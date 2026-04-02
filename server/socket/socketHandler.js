import db from '../config/db.js';

const onlineUsers = new Map();
const userSockets = new Map();

export function setupSocket(io) {
    io.on('connection', (socket) => {
        console.log(`Socket connected: ${socket.id}`);

        socket.on('user:connect', async (userId) => {
            try {
                console.log(`User ${userId} connected`);
                onlineUsers.set(socket.id, userId);
                userSockets.set(userId, socket.id);

                await db.prepare('UPDATE users SET is_online = 1 WHERE id = ?').run(userId);

                const chats = await db.prepare('SELECT chat_id FROM chat_members WHERE user_id = ?').all(userId);
                chats.forEach((chat) => {
                    socket.join(`chat_${chat.chat_id}`);
                });

                socket.broadcast.emit('user:online', { userId });
            } catch (error) {
                console.error('Socket user:connect error:', error);
            }
        });

        socket.on('chat:join', (chatId) => {
            socket.join(`chat_${chatId}`);
        });

        socket.on('message:send', async (data) => {
            try {
                const { chatId, senderId, message, fileUrl, fileType } = data;

                const result = await db.prepare(
                    'INSERT INTO messages (chat_id, sender_id, message, file_url, file_type) VALUES (?, ?, ?, ?, ?)'
                ).run(chatId, senderId, message || null, fileUrl || null, fileType || null);

                const newMessage = await db.prepare(`
                    SELECT m.id, m.chat_id, m.sender_id, m.message, m.file_url, m.file_type,
                        m.status, m.created_at,
                        u.name AS sender_name, u.avatar AS sender_avatar
                    FROM messages m
                    JOIN users u ON u.id = m.sender_id
                    WHERE m.id = ?
                `).get(result.lastInsertRowid);

                io.to(`chat_${chatId}`).emit('message:new', newMessage);
            } catch (error) {
                console.error('Socket message:send error:', error);
                socket.emit('error', { message: 'Failed to send message' });
            }
        });

        socket.on('message:typing', (data) => {
            socket.to(`chat_${data.chatId}`).emit('message:typing', data);
        });

        socket.on('message:stop-typing', (data) => {
            socket.to(`chat_${data.chatId}`).emit('message:stop-typing', data);
        });

        socket.on('message:seen', async (data) => {
            try {
                const { chatId, userId } = data;
                await db.prepare(
                    "UPDATE messages SET status = 'seen' WHERE chat_id = ? AND sender_id != ? AND status != 'seen'"
                ).run(chatId, userId);
                socket.to(`chat_${chatId}`).emit('message:seen', { chatId, userId });
            } catch (error) {
                console.error('Socket message:seen error:', error);
            }
        });

        socket.on('call:initiate', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:incoming', data);
        });

        socket.on('call:accept', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:accepted', { answer: data.answer });
        });

        socket.on('call:reject', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:rejected');
        });

        socket.on('call:end', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:ended');
        });

        socket.on('call:ice-candidate', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:ice-candidate', { candidate: data.candidate });
        });

        socket.on('disconnect', async () => {
            try {
                const userId = onlineUsers.get(socket.id);
                if (userId) {
                    onlineUsers.delete(socket.id);
                    userSockets.delete(userId);
                    await db.prepare("UPDATE users SET is_online = 0, last_seen = datetime('now') WHERE id = ?").run(userId);
                    socket.broadcast.emit('user:offline', { userId });
                }
            } catch (error) {
                console.error('Socket disconnect error:', error);
            }
        });
    });
}

export { onlineUsers, userSockets };
