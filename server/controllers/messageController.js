import db from '../config/db.js';

// Get messages for a chat
export async function getMessages(req, res) {
    try {
        const chatId = req.params.chatId;
        const userId = req.user.id;
        const limit = parseInt(req.query.limit) || 50;
        const offset = parseInt(req.query.offset) || 0;

        // Verify user is a member
        const membership = await db.prepare(
            'SELECT id FROM chat_members WHERE chat_id = ? AND user_id = ?'
        ).get(chatId, userId);

        if (!membership) {
            return res.status(403).json({ error: 'You are not a member of this chat.' });
        }

        const messages = await db.prepare(`
      SELECT 
        m.id, m.chat_id, m.sender_id, m.message, m.file_url, m.file_type,
        m.status, m.created_at,
        u.name AS sender_name, u.avatar AS sender_avatar
      FROM messages m
      JOIN users u ON u.id = m.sender_id
      WHERE m.chat_id = ?
      ORDER BY m.created_at ASC
      LIMIT ? OFFSET ?
    `).all(chatId, limit, offset);

        // Mark messages as seen
        await db.prepare(
            "UPDATE messages SET status = 'seen' WHERE chat_id = ? AND sender_id != ? AND status != 'seen'"
        ).run(chatId, userId);

        res.json(messages);
    } catch (error) {
        console.error('GetMessages error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Send a message
export async function sendMessage(req, res) {
    try {
        const { chatId, message, fileUrl, fileType } = req.body;
        const senderId = req.user.id;

        if (!chatId || (!message && !fileUrl)) {
            return res.status(400).json({ error: 'Chat ID and message or file are required.' });
        }

        // Verify user is a member
        const membership = await db.prepare(
            'SELECT id FROM chat_members WHERE chat_id = ? AND user_id = ?'
        ).get(chatId, senderId);

        if (!membership) {
            return res.status(403).json({ error: 'You are not a member of this chat.' });
        }

        const result = await db.prepare(
            'INSERT INTO messages (chat_id, sender_id, message, file_url, file_type) VALUES (?, ?, ?, ?, ?)'
        ).run(chatId, senderId, message || null, fileUrl || null, fileType || null);

        // Fetch the created message with sender info
        const newMessage = await db.prepare(`
      SELECT 
        m.id, m.chat_id, m.sender_id, m.message, m.file_url, m.file_type,
        m.status, m.created_at,
        u.name AS sender_name, u.avatar AS sender_avatar
      FROM messages m
      JOIN users u ON u.id = m.sender_id
      WHERE m.id = ?
    `).get(result.lastInsertRowid);

        res.status(201).json(newMessage);
    } catch (error) {
        console.error('SendMessage error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Delete a message
export async function deleteMessage(req, res) {
    try {
        const messageId = req.params.id;
        const userId = req.user.id;

        const msg = await db.prepare(
            'SELECT id FROM messages WHERE id = ? AND sender_id = ?'
        ).get(messageId, userId);

        if (!msg) {
            return res.status(404).json({ error: 'Message not found or not authorized.' });
        }

        await db.prepare('DELETE FROM messages WHERE id = ?').run(messageId);

        res.json({ message: 'Message deleted.' });
    } catch (error) {
        console.error('DeleteMessage error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}
