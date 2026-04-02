import db from '../config/db.js';

// Get all groups for the current user
export async function getGroups(req, res) {
    try {
        const userId = req.user.id;

        const groups = await db.prepare(`
            SELECT c.*, 
                (SELECT COUNT(*) FROM chat_members WHERE chat_id = c.id) as member_count
            FROM chats c
            JOIN chat_members cm ON cm.chat_id = c.id
            WHERE cm.user_id = ? AND c.type = 'group'
            ORDER BY c.created_at DESC
        `).all(userId);

        // Get members for each group
        for (const group of groups) {
            group.members = await db.prepare(`
                SELECT u.id, u.name, u.avatar, u.is_online
                FROM users u
                JOIN chat_members cm ON cm.user_id = u.id
                WHERE cm.chat_id = ?
            `).all(group.id);

            // Get last message
            group.last_message = await db.prepare(`
                SELECT id, message, sender_id, created_at
                FROM messages WHERE chat_id = ?
                ORDER BY created_at DESC LIMIT 1
            `).get(group.id) || null;
        }

        res.json(groups);
    } catch (error) {
        console.error('GetGroups error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Update group info
export async function updateGroup(req, res) {
    try {
        const groupId = req.params.id;
        const userId = req.user.id;
        const { name, avatar } = req.body;

        // Verify user is a member
        const membership = await db.prepare(
            'SELECT id FROM chat_members WHERE chat_id = ? AND user_id = ?'
        ).get(groupId, userId);

        if (!membership) {
            return res.status(403).json({ error: 'Not a member of this group.' });
        }

        const fields = [];
        const values = [];
        if (name) { fields.push('name = ?'); values.push(name); }
        if (avatar) { fields.push('avatar = ?'); values.push(avatar); }

        if (fields.length > 0) {
            values.push(groupId);
            await db.prepare(`UPDATE chats SET ${fields.join(', ')} WHERE id = ?`).run(...values);
        }

        const group = await db.prepare('SELECT * FROM chats WHERE id = ?').get(groupId);
        group.members = await db.prepare(`
            SELECT u.id, u.name, u.avatar, u.is_online
            FROM users u JOIN chat_members cm ON cm.user_id = u.id
            WHERE cm.chat_id = ?
        `).all(groupId);

        res.json(group);
    } catch (error) {
        console.error('UpdateGroup error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Add members to group
export async function addMembers(req, res) {
    try {
        const groupId = req.params.id;
        const { memberIds } = req.body;

        if (!memberIds || !Array.isArray(memberIds) || memberIds.length === 0) {
            return res.status(400).json({ error: 'Member IDs required.' });
        }

        const insert = db.prepare('INSERT OR IGNORE INTO chat_members (chat_id, user_id) VALUES (?, ?)');
        for (const id of memberIds) {
            await insert.run(groupId, id);
        }

        const members = await db.prepare(`
            SELECT u.id, u.name, u.avatar, u.is_online
            FROM users u JOIN chat_members cm ON cm.user_id = u.id
            WHERE cm.chat_id = ?
        `).all(groupId);

        res.json({ members });
    } catch (error) {
        console.error('AddMembers error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Remove member from group
export async function removeMember(req, res) {
    try {
        const { id: groupId, userId: targetUserId } = req.params;

        await db.prepare('DELETE FROM chat_members WHERE chat_id = ? AND user_id = ?')
            .run(groupId, targetUserId);

        res.json({ message: 'Member removed.' });
    } catch (error) {
        console.error('RemoveMember error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Leave group
export async function leaveGroup(req, res) {
    try {
        const groupId = req.params.id;
        const userId = req.user.id;

        await db.prepare('DELETE FROM chat_members WHERE chat_id = ? AND user_id = ?')
            .run(groupId, userId);

        res.json({ message: 'Left the group.' });
    } catch (error) {
        console.error('LeaveGroup error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Delete group
export async function deleteGroup(req, res) {
    try {
        const groupId = req.params.id;
        const userId = req.user.id;

        const chat = await db.prepare('SELECT * FROM chats WHERE id = ? AND created_by = ?').get(groupId, userId);
        if (!chat) {
            return res.status(403).json({ error: 'Only the group creator can delete it.' });
        }

        await db.prepare('DELETE FROM messages WHERE chat_id = ?').run(groupId);
        await db.prepare('DELETE FROM chat_members WHERE chat_id = ?').run(groupId);
        await db.prepare('DELETE FROM chats WHERE id = ?').run(groupId);

        res.json({ message: 'Group deleted.' });
    } catch (error) {
        console.error('DeleteGroup error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}
