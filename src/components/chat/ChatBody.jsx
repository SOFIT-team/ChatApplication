import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble.jsx';
import TypingIndicator from './TypingIndicator.jsx';
import LoadingSpinner from '../common/LoadingSpinner.jsx';
import { useChat } from '../../context/ChatContext.jsx';
import { useSocket } from '../../context/SocketContext.jsx';

const ChatBody = () => {
    const { messages, activeChat, loadingMessages } = useChat();
    const { typingUsers } = useSocket();
    const messagesEndRef = useRef(null);
    const chatBodyRef = useRef(null);

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    // Group messages by date
    const groupMessagesByDate = (msgs) => {
        const groups = [];
        let currentDate = null;

        msgs.forEach((msg) => {
            const msgDate = new Date(msg.created_at).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            if (msgDate !== currentDate) {
                currentDate = msgDate;
                groups.push({ type: 'date', date: msgDate });
            }
            groups.push({ type: 'message', data: msg });
        });

        return groups;
    };

    if (loadingMessages) {
        return (
            <div className="chat-body chat-page-group slimscroll">
                <LoadingSpinner text="Loading messages..." />
            </div>
        );
    }

    const isGroup = activeChat?.type === 'group';
    const typingInChat = activeChat ? typingUsers[activeChat.id] : null;
    const grouped = groupMessagesByDate(messages);

    return (
        <div className="chat-body chat-page-group slimscroll" ref={chatBodyRef}>
            <div className="messages">
                {messages.length === 0 && (
                    <div className="text-center py-5">
                        <div className="mb-3">
                            <i className="ti ti-message-2 fs-1 text-muted"></i>
                        </div>
                        <p className="text-muted">No messages yet. Start the conversation!</p>
                    </div>
                )}

                {grouped.map((item, idx) => {
                    if (item.type === 'date') {
                        return (
                            <div className="chat-line" key={`date-${idx}`}>
                                <span className="chat-date">{item.date}</span>
                            </div>
                        );
                    }
                    return (
                        <MessageBubble
                            key={item.data.id}
                            message={item.data}
                            isGroup={isGroup}
                        />
                    );
                })}

                {typingInChat && <TypingIndicator userName={typingInChat.userName} />}

                <div ref={messagesEndRef} />
            </div>
        </div>
    );
};

export default ChatBody;
