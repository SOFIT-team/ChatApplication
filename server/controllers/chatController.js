import db from '../config/db.js';

// Get all chats for the current user
export async function getChats(req, res) {
    try {
        const userId = req.user.id;

        // Get all chat IDs for this user
        const chatIds = (await db.prepare(
            'SELECT chat_id FROM chat_members WHERE user_id = ?'
        ).all(userId)).map(r => r.chat_id);

        if (chatIds.length === 0) {
            return res.json([]);
        }

        const chats = [];

        for (const chatId of chatIds) {
            const chat = await db.prepare('SELECT * FROM chats WHERE id = ?').get(chatId);
            if (!chat) continue;

            // Get last message
            const lastMessage = await db.prepare(`
        SELECT id, message, sender_id, file_url, created_at
        FROM messages WHERE chat_id = ?
        ORDER BY created_at DESC LIMIT 1
      `).get(chatId);

            // Get unread count
            const unread = await db.prepare(`
        SELECT COUNT(*) as count FROM messages
        WHERE chat_id = ? AND sender_id != ? AND status != 'seen'
      `).get(chatId, userId);

            chat.last_message = lastMessage || null;
            chat.unread_count = unread.count;

            if (chat.type === 'private') {
                // Get the other user
                const otherUser = await db.prepare(`
          SELECT u.id, u.name, u.avatar, u.is_online, u.last_seen, u.status_text
          FROM users u
          JOIN chat_members cm ON cm.user_id = u.id
          WHERE cm.chat_id = ? AND u.id != ?
        `).get(chatId, userId);
                chat.otherUser = otherUser || null;
            } else {
                // Get group members
                chat.members = await db.prepare(`
          SELECT u.id, u.name, u.avatar, u.is_online
          FROM users u
          JOIN chat_members cm ON cm.user_id = u.id
          WHERE cm.chat_id = ?
        `).all(chatId);
            }

            chats.push(chat);
        }

        // Sort by last message time
        chats.sort((a, b) => {
            const timeA = a.last_message?.created_at || a.created_at;
            const timeB = b.last_message?.created_at || b.created_at;
            return timeB > timeA ? 1 : -1;
        });

        res.json(chats);
    } catch (error) {
        console.error('GetChats error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Create a new chat (private or group)
export async function createChat(req, res) {
    try {
        const { type, name, memberIds } = req.body;
        const userId = req.user.id;

        if (type === 'private') {
            if (!memberIds || memberIds.length !== 1) {
                return res.status(400).json({ error: 'Private chat requires exactly one other member.' });
            }

            // Check if private chat already exists
            const existing = await db.prepare(`
        SELECT c.id FROM chats c
        JOIN chat_members cm1 ON cm1.chat_id = c.id AND cm1.user_id = ?
        JOIN chat_members cm2 ON cm2.chat_id = c.id AND cm2.user_id = ?
        WHERE c.type = 'private'
      `).get(userId, memberIds[0]);

            if (existing) {
                return res.json({ chatId: existing.id, existing: true });
            }
        }

        // Create chat
        const result = await db.prepare(
            'INSERT INTO chats (type, name, created_by) VALUES (?, ?, ?)'
        ).run(type || 'private', name || null, userId);

        const chatId = result.lastInsertRowid;

        // Add creator as member
        await db.prepare('INSERT INTO chat_members (chat_id, user_id) VALUES (?, ?)').run(chatId, userId);

        // Add other members
        if (memberIds && memberIds.length > 0) {
            const insertMember = db.prepare('INSERT INTO chat_members (chat_id, user_id) VALUES (?, ?)');
            for (const id of memberIds) {
                await insertMember.run(chatId, id);
            }
        }

        res.status(201).json({ chatId: Number(chatId), existing: false });
    } catch (error) {
        console.error('CreateChat error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Get single chat by ID
export async function getChatById(req, res) {
    try {
        const chatId = req.params.chatId;
        const userId = req.user.id;

        // Verify user is a member
        const membership = await db.prepare(
            'SELECT id FROM chat_members WHERE chat_id = ? AND user_id = ?'
        ).get(chatId, userId);

        if (!membership) {
            return res.status(403).json({ error: 'You are not a member of this chat.' });
        }

        const chat = await db.prepare('SELECT * FROM chats WHERE id = ?').get(chatId);

        if (!chat) {
            return res.status(404).json({ error: 'Chat not found.' });
        }

        // Get members
        chat.members = await db.prepare(`
      SELECT u.id, u.name, u.avatar, u.is_online, u.last_seen
      FROM users u
      JOIN chat_members cm ON cm.user_id = u.id
      WHERE cm.chat_id = ?
    `).all(chatId);

        res.json(chat);
    } catch (error) {
        console.error('GetChatById error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}
