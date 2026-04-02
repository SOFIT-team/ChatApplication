import { API_BASE, API_ROOT } from '../config/runtime.js';

// Helper to get auth headers
function getHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
}

// Generic request helper
async function request(endpoint, options = {}) {
    const res = await fetch(`${API_BASE}${endpoint}`, {
        headers: getHeaders(),
        ...options,
    });

    let data = null;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
        data = await res.json();
    }

    if (!res.ok) {
        throw new Error(data?.error || 'Something went wrong');
    }

    return data;
}

// ===== AUTH =====
export async function loginUser(email, password) {
    return request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
}

export async function registerUser(name, email, password) {
    return request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
    });
}

export async function getMe() {
    return request('/auth/me');
}

// ===== USERS =====
export async function getAllUsers() {
    return request('/users');
}

export async function getUserById(id) {
    return request(`/users/${id}`);
}

export async function updateProfile(data) {
    return request('/users/profile', {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

export async function changePassword(oldPassword, newPassword) {
    return request('/users/password', {
        method: 'PUT',
        body: JSON.stringify({ oldPassword, newPassword }),
    });
}

// ===== CHATS =====
export async function getChats() {
    return request('/chats');
}

export async function createChat(type, memberIds, name) {
    return request('/chats', {
        method: 'POST',
        body: JSON.stringify({ type, memberIds, name }),
    });
}

export async function getChatById(chatId) {
    return request(`/chats/${chatId}`);
}

// ===== MESSAGES =====
export async function getMessages(chatId, limit = 50, offset = 0) {
    return request(`/messages/${chatId}?limit=${limit}&offset=${offset}`);
}

export async function sendMessage(chatId, message, fileUrl, fileType) {
    return request('/messages', {
        method: 'POST',
        body: JSON.stringify({ chatId, message, fileUrl, fileType }),
    });
}

export async function deleteMessage(id) {
    return request(`/messages/${id}`, { method: 'DELETE' });
}

// ===== GROUPS =====
export async function getGroups() {
    return request('/groups');
}

export async function updateGroup(groupId, data) {
    return request(`/groups/${groupId}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

export async function addGroupMembers(groupId, memberIds) {
    return request(`/groups/${groupId}/members`, {
        method: 'POST',
        body: JSON.stringify({ memberIds }),
    });
}

export async function removeGroupMember(groupId, userId) {
    return request(`/groups/${groupId}/members/${userId}`, { method: 'DELETE' });
}

export async function leaveGroup(groupId) {
    return request(`/groups/${groupId}/leave`, { method: 'PUT' });
}

export async function deleteGroup(groupId) {
    return request(`/groups/${groupId}`, { method: 'DELETE' });
}

// ===== FILE UPLOAD =====
export async function uploadFile(file) {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${API_ROOT}/api/upload`, {
        method: 'POST',
        headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: formData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || 'Upload failed');
    return data;
}

// ===== ADMIN =====
export async function getAdminUsers() {
    return request('/users/admin');
}
