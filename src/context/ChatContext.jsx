import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { getChats, getMessages as fetchMessages, sendMessage as apiSendMessage, createChat } from '../services/api.js';
import { useAuth } from './AuthContext.jsx';
import { useSocket } from './SocketContext.jsx';

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
    const { user, isAuthenticated } = useAuth();
    const { socket, joinChat } = useSocket();
    const [chats, setChats] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [loadingChats, setLoadingChats] = useState(false);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [sidebarTab, setSidebarTab] = useState('chats'); // chats, contacts, groups, profile, settings
    const activeChatRef = useRef(null);

    // Keep ref in sync
    useEffect(() => {
        activeChatRef.current = activeChat;
    }, [activeChat]);

    // Load chats on mount
    const loadChats = useCallback(async () => {
        if (!isAuthenticated) return;
        setLoadingChats(true);
        try {
            const data = await getChats();
            setChats(data);
        } catch (err) {
            console.error('Failed to load chats:', err);
        } finally {
            setLoadingChats(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        loadChats();
    }, [loadChats]);

    // Load messages when active chat changes
    const loadMessages = useCallback(async (chatId) => {
        if (!chatId) return;
        setLoadingMessages(true);
        try {
            const data = await fetchMessages(chatId);
            setMessages(data);
            joinChat(chatId);
        } catch (err) {
            console.error('Failed to load messages:', err);
        } finally {
            setLoadingMessages(false);
        }
    }, [joinChat]);

    // Select a chat
    const selectChat = useCallback((chat) => {
        setActiveChat(chat);
        if (chat) {
            loadMessages(chat.id);
        } else {
            setMessages([]);
        }
    }, [loadMessages]);

    // Start a new private chat
    const startPrivateChat = useCallback(async (otherUserId) => {
        try {
            const result = await createChat('private', [otherUserId]);
            await loadChats();
            // Find the chat and select it
            const allChats = await getChats();
            const chat = allChats.find(c => c.id === result.chatId);
            if (chat) {
                selectChat(chat);
            }
            return result;
        } catch (err) {
            console.error('Failed to start chat:', err);
            throw err;
        }
    }, [loadChats, selectChat]);

    // Create a group chat
    const startGroupChat = useCallback(async (name, memberIds) => {
        try {
            const result = await createChat('group', memberIds, name);
            await loadChats();
            const allChats = await getChats();
            const chat = allChats.find(c => c.id === result.chatId);
            if (chat) {
                selectChat(chat);
            }
            return result;
        } catch (err) {
            console.error('Failed to create group:', err);
            throw err;
        }
    }, [loadChats, selectChat]);

    // Send a message
    const sendMsg = useCallback(async (text, fileUrl, fileType) => {
        if (!activeChat) return;
        try {
            const msg = await apiSendMessage(activeChat.id, text, fileUrl, fileType);
            // Message will arrive via socket, but add optimistically
            setMessages(prev => {
                if (prev.find(m => m.id === msg.id)) return prev;
                return [...prev, msg];
            });
            // Update chat list last message
            setChats(prev => prev.map(c => {
                if (c.id === activeChat.id) {
                    return { ...c, last_message: msg, unread_count: 0 };
                }
                return c;
            }));
        } catch (err) {
            console.error('Failed to send message:', err);
            throw err;
        }
    }, [activeChat]);

    // Listen for new messages via socket
    useEffect(() => {
        if (!socket) return;

        const handleNewMessage = (msg) => {
            // If message is for the active chat, add to messages
            if (activeChatRef.current && msg.chat_id === activeChatRef.current.id) {
                setMessages(prev => {
                    if (prev.find(m => m.id === msg.id)) return prev;
                    return [...prev, msg];
                });
            }
            // Update chat list
            setChats(prev => {
                const updated = prev.map(c => {
                    if (c.id === msg.chat_id) {
                        const isActive = activeChatRef.current && activeChatRef.current.id === msg.chat_id;
                        return {
                            ...c,
                            last_message: msg,
                            unread_count: isActive ? 0 : (c.unread_count || 0) + (msg.sender_id !== user?.id ? 1 : 0)
                        };
                    }
                    return c;
                });
                // Sort by last message time
                return updated.sort((a, b) => {
                    const timeA = a.last_message?.created_at || a.created_at;
                    const timeB = b.last_message?.created_at || b.created_at;
                    return timeB > timeA ? 1 : -1;
                });
            });
        };

        const handleMessageSeen = ({ chatId }) => {
            if (activeChatRef.current && chatId === activeChatRef.current.id) {
                setMessages(prev => prev.map(m => ({ ...m, status: 'seen' })));
            }
        };

        socket.on('message:new', handleNewMessage);
        socket.on('message:seen', handleMessageSeen);

        return () => {
            socket.off('message:new', handleNewMessage);
            socket.off('message:seen', handleMessageSeen);
        };
    }, [socket, user]);

    const value = {
        chats,
        activeChat,
        messages,
        loadingChats,
        loadingMessages,
        sidebarTab,
        setSidebarTab,
        selectChat,
        sendMsg,
        loadChats,
        loadMessages,
        startPrivateChat,
        startGroupChat,
        setMessages,
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
}

export function useChat() {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
}

export default ChatContext;
