-- DreamsChat Database Schema
-- Run this file to set up the database

CREATE DATABASE IF NOT EXISTS dreamschat;
USE dreamschat;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar VARCHAR(500) DEFAULT '/assets/img/profiles/avatar-16.jpg',
  status_text VARCHAR(255) DEFAULT 'Hey there! I am using DreamsChat',
  is_online TINYINT(1) DEFAULT 0,
  last_seen DATETIME DEFAULT CURRENT_TIMESTAMP,
  role ENUM('user','admin') DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Chats table (private & group)
CREATE TABLE IF NOT EXISTS chats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('private','group') DEFAULT 'private',
  name VARCHAR(255) DEFAULT NULL,
  avatar VARCHAR(500) DEFAULT NULL,
  created_by INT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Chat members (who belongs to which chat)
CREATE TABLE IF NOT EXISTS chat_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chat_id INT NOT NULL,
  user_id INT NOT NULL,
  joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_member (chat_id, user_id)
);

-- Messages table
CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chat_id INT NOT NULL,
  sender_id INT NOT NULL,
  message TEXT,
  file_url VARCHAR(500) DEFAULT NULL,
  file_type VARCHAR(50) DEFAULT NULL,
  status ENUM('sent','delivered','seen') DEFAULT 'sent',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Calls table
CREATE TABLE IF NOT EXISTS calls (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chat_id INT NOT NULL,
  caller_id INT NOT NULL,
  receiver_id INT NOT NULL,
  type ENUM('voice','video') NOT NULL,
  status ENUM('ringing','accepted','rejected','missed','ended') DEFAULT 'ringing',
  duration INT DEFAULT 0,
  started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  ended_at DATETIME DEFAULT NULL,
  FOREIGN KEY (chat_id) REFERENCES chats(id),
  FOREIGN KEY (caller_id) REFERENCES users(id),
  FOREIGN KEY (receiver_id) REFERENCES users(id)
);

-- Indexes for performance
CREATE INDEX idx_messages_chat ON messages(chat_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_chat_members_user ON chat_members(user_id);
CREATE INDEX idx_chat_members_chat ON chat_members(chat_id);
CREATE INDEX idx_users_email ON users(email);

-- ============================================
-- SEED DATA (Sample Users & Conversations)
-- Password for all users: "password123"
-- bcrypt hash: $2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi
-- ============================================

INSERT INTO users (name, email, password, avatar, status_text, is_online) VALUES
('Mark Williams', 'mark@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-01.jpg', 'Available', 1),
('Sarika Jain', 'sarika@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-02.jpg', 'Busy', 0),
('Clyde Smith', 'clyde@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-03.jpg', 'At work', 1),
('Carla Jenkins', 'carla@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-04.jpg', 'Hey there!', 0),
('Federico Wells', 'federico@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-05.jpg', 'Available', 1),
('Edward Lietz', 'edward@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-06.jpg', 'Online', 1),
('Estell Gibson', 'estell@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-07.jpg', 'Do not disturb', 0),
('Sharon Ford', 'sharon@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-08.jpg', 'Available', 0),
('Admin User', 'admin@dreamschat.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '/assets/img/profiles/avatar-16.jpg', 'System Admin', 1);

-- Update admin role
UPDATE users SET role = 'admin' WHERE email = 'admin@dreamschat.com';

-- Create private chats between Admin(9) and other users
INSERT INTO chats (type, created_by) VALUES
('private', 9),
('private', 9),
('private', 9),
('private', 9),
('private', 9),
('private', 9),
('private', 9),
('private', 9);

-- Add members to private chats
INSERT INTO chat_members (chat_id, user_id) VALUES
(1, 9), (1, 1),
(2, 9), (2, 2),
(3, 9), (3, 3),
(4, 9), (4, 4),
(5, 9), (5, 5),
(6, 9), (6, 6),
(7, 9), (7, 7),
(8, 9), (8, 8);

-- Create a group chat
INSERT INTO chats (type, name, avatar, created_by) VALUES
('group', 'DreamsChat Team', '/assets/img/profiles/avatar-15.jpg', 9);

INSERT INTO chat_members (chat_id, user_id) VALUES
(9, 9), (9, 1), (9, 2), (9, 3), (9, 6);

-- Sample messages in chat 1 (Admin <-> Mark)
INSERT INTO messages (chat_id, sender_id, message, status) VALUES
(1, 1, 'Hey! How are you doing?', 'seen'),
(1, 9, 'I am good, thanks! How about you?', 'seen'),
(1, 1, 'Great! Working on the new project. Wanted to discuss some ideas.', 'seen'),
(1, 9, 'Sure, I am free now. What do you have in mind?', 'seen'),
(1, 1, 'Let me send you the design mockups 🔥', 'delivered');

-- Sample messages in chat 2 (Admin <-> Sarika)
INSERT INTO messages (chat_id, sender_id, message, status) VALUES
(2, 2, 'Do you know which framework we are using?', 'seen'),
(2, 9, 'React with Vite for the frontend', 'seen'),
(2, 2, 'Perfect! I will start the integration tomorrow.', 'delivered');

-- Sample messages in chat 6 (Admin <-> Edward)
INSERT INTO messages (chat_id, sender_id, message, status) VALUES
(6, 6, 'Hi, the documents are ready for review.', 'seen'),
(6, 9, 'Thanks Edward, I will check them now.', 'seen'),
(6, 6, 'Also, can we schedule a call for tomorrow?', 'seen'),
(6, 9, 'Sure, 10 AM works for me.', 'delivered');

-- Sample messages in group chat (chat 9)
INSERT INTO messages (chat_id, sender_id, message, status) VALUES
(9, 1, 'Hey team! Sprint review is at 3 PM today.', 'seen'),
(9, 3, 'Got it, I will prepare the demo.', 'seen'),
(9, 2, 'Should I update the presentation?', 'seen'),
(9, 9, 'Yes please! Let us make it great. 💪', 'delivered');
