import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext.jsx';
import { SOCKET_URL } from '../config/runtime.js';

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
    const { user, isAuthenticated } = useAuth();
    const [socket, setSocket] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState(new Set());
    const [typingUsers, setTypingUsers] = useState({}); // { chatId: { userId, userName } }
    const socketRef = useRef(null);

    useEffect(() => {
        if (isAuthenticated && user) {
            // Connect socket
            const newSocket = io(SOCKET_URL, {
                transports: ['websocket', 'polling'],
            });

            newSocket.on('connect', () => {
                console.log('🔌 Socket connected:', newSocket.id);
                newSocket.emit('user:connect', user.id);
            });

            // Handle online/offline
            newSocket.on('user:online', ({ userId }) => {
                setOnlineUsers(prev => new Set([...prev, userId]));
            });

            newSocket.on('user:offline', ({ userId }) => {
                setOnlineUsers(prev => {
                    const updated = new Set(prev);
                    updated.delete(userId);
                    return updated;
                });
            });

            // Handle typing
            newSocket.on('message:typing', ({ chatId, userId, userName }) => {
                setTypingUsers(prev => ({ ...prev, [chatId]: { userId, userName } }));
            });

            newSocket.on('message:stop-typing', ({ chatId, userId }) => {
                setTypingUsers(prev => {
                    const updated = { ...prev };
                    if (updated[chatId]?.userId === userId) {
                        delete updated[chatId];
                    }
                    return updated;
                });
            });

            socketRef.current = newSocket;
            setSocket(newSocket);

            return () => {
                newSocket.disconnect();
            };
        } else if (socketRef.current) {
            socketRef.current.disconnect();
            socketRef.current = null;
            setSocket(null);
        }
    }, [isAuthenticated, user]);

    // Helper functions
    function joinChat(chatId) {
        if (socket) {
            socket.emit('chat:join', chatId);
        }
    }

    function sendMessage(chatId, message, fileUrl, fileType) {
        if (socket && user) {
            socket.emit('message:send', {
                chatId,
                senderId: user.id,
                message,
                fileUrl,
                fileType,
            });
        }
    }

    function emitTyping(chatId) {
        if (socket && user) {
            socket.emit('message:typing', {
                chatId,
                userId: user.id,
                userName: user.name,
            });
        }
    }

    function emitStopTyping(chatId) {
        if (socket && user) {
            socket.emit('message:stop-typing', {
                chatId,
                userId: user.id,
            });
        }
    }

    function markSeen(chatId) {
        if (socket && user) {
            socket.emit('message:seen', {
                chatId,
                userId: user.id,
            });
        }
    }

    function isUserOnline(userId) {
        return onlineUsers.has(userId);
    }

    const value = {
        socket,
        onlineUsers,
        typingUsers,
        joinChat,
        sendMessage,
        emitTyping,
        emitStopTyping,
        markSeen,
        isUserOnline,
    };

    return (
        <SocketContext.Provider value={value}>
            {children}
        </SocketContext.Provider>
    );
}

export function useSocket() {
    const context = useContext(SocketContext);
    if (!context) {
        throw new Error('useSocket must be used within a SocketProvider');
    }
    return context;
}

export default SocketContext;
