import db from '../config/db.js';
import bcrypt from 'bcryptjs';

// Get all users (for contacts list)
export async function getAllUsers(req, res) {
    try {
        const users = await db.prepare(
            'SELECT id, name, email, avatar, status_text, is_online, last_seen, role, created_at FROM users WHERE id != ? ORDER BY name'
        ).all(req.user.id);
        res.json(users);
    } catch (error) {
        console.error('GetAllUsers error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Get single user by ID
export async function getUserById(req, res) {
    try {
        const user = await db.prepare(
            'SELECT id, name, email, avatar, status_text, is_online, last_seen, role, created_at FROM users WHERE id = ?'
        ).get(req.params.id);

        if (!user) {
            return res.status(404).json({ error: 'User not found.' });
        }

        res.json(user);
    } catch (error) {
        console.error('GetUserById error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Update user profile
export async function updateProfile(req, res) {
    try {
        const { name, status_text, avatar } = req.body;
        const userId = req.user.id;

        const fields = [];
        const values = [];

        if (name) { fields.push('name = ?'); values.push(name); }
        if (status_text !== undefined) { fields.push('status_text = ?'); values.push(status_text); }
        if (avatar) { fields.push('avatar = ?'); values.push(avatar); }

        if (fields.length === 0) {
            return res.status(400).json({ error: 'No fields to update.' });
        }

        values.push(userId);
        await db.prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`).run(...values);

        const user = await db.prepare(
            'SELECT id, name, email, avatar, status_text, is_online, role, created_at FROM users WHERE id = ?'
        ).get(userId);

        res.json(user);
    } catch (error) {
        console.error('UpdateProfile error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Change password
export async function changePassword(req, res) {
    try {
        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            return res.status(400).json({ error: 'Old and new passwords are required.' });
        }

        const user = await db.prepare('SELECT password FROM users WHERE id = ?').get(req.user.id);
        const isMatch = await bcrypt.compare(oldPassword, user.password);

        if (!isMatch) {
            return res.status(401).json({ error: 'Current password is incorrect.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        await db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashedPassword, req.user.id);

        res.json({ message: 'Password updated successfully.' });
    } catch (error) {
        console.error('ChangePassword error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}

// Admin: Get all users with stats
export async function getAdminUsers(req, res) {
    try {
        const users = await db.prepare(`
      SELECT u.id, u.name, u.email, u.avatar, u.is_online, u.role, u.created_at,
        (SELECT COUNT(*) FROM messages WHERE sender_id = u.id) as total_messages
      FROM users u
      ORDER BY u.created_at DESC
    `).all();
        res.json(users);
    } catch (error) {
        console.error('GetAdminUsers error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}
