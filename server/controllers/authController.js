import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../config/db.js';
import { getJwtExpiresIn, getJwtSecret } from '../config/env.js';

// Register a new user
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email and password are required.' });
        }

        // Check if user already exists
        const existing = await db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        if (existing) {
            return res.status(409).json({ error: 'Email already registered.' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert user
        const result = await db.prepare(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)'
        ).run(name, email, hashedPassword);

        // Generate JWT
        const token = jwt.sign(
            { id: result.lastInsertRowid, email, role: 'user' },
            getJwtSecret(),
            { expiresIn: getJwtExpiresIn() }
        );

        // Fetch created user (without password)
        const user = await db.prepare(
            'SELECT id, name, email, avatar, status_text, is_online, role, created_at FROM users WHERE id = ?'
        ).get(result.lastInsertRowid);

        res.status(201).json({ token, user });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ error: 'Server error during registration.' });
    }
}

// Login user
export async function login(req, res) {
    try {
        console.log('Login attempt body:', req.body);
        console.log('Login attempt headers:', req.headers);
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required.' });
        }

        // Find user
        const user = await db.prepare('SELECT * FROM users WHERE email = ?').get(email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        // Update online status
        await db.prepare('UPDATE users SET is_online = 1 WHERE id = ?').run(user.id);

        // Generate JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            getJwtSecret(),
            { expiresIn: getJwtExpiresIn() }
        );

        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        userWithoutPassword.is_online = 1;

        res.json({ token, user: userWithoutPassword });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error during login.' });
    }
}

// Get current user profile
export async function getMe(req, res) {
    try {
        const user = await db.prepare(
            'SELECT id, name, email, avatar, status_text, is_online, role, created_at FROM users WHERE id = ?'
        ).get(req.user.id);

        if (!user) {
            return res.status(404).json({ error: 'User not found.' });
        }

        res.json(user);
    } catch (error) {
        console.error('GetMe error:', error);
        res.status(500).json({ error: 'Server error.' });
    }
}
