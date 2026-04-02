import React from 'react';
import Avatar from '../common/Avatar.jsx';
import Badge from '../common/Badge.jsx';

const ChatListItem = ({ chat, isActive, onClick, currentUserId }) => {
    const isGroup = chat.type === 'group';
    const otherUser = chat.otherUser;
    const name = isGroup ? chat.name : (otherUser?.name || 'Unknown');
    const avatar = isGroup ? (chat.avatar || '/assets/img/profiles/avatar-15.jpg') : (otherUser?.avatar || '/assets/img/profiles/avatar-16.jpg');

    const getLastMessage = () => {
        if (!chat.last_message) return 'No messages yet';
        const prefix = chat.last_message.sender_id === currentUserId ? 'You: ' : '';
        if (chat.last_message.file_url) return `${prefix}📎 File`;
        return `${prefix}${chat.last_message.message || ''}`;
    };

    const getTime = () => {
        const dateStr = chat.last_message?.created_at || chat.created_at;
        if (!dateStr) return '';
        const d = new Date(dateStr);
        const now = new Date();
        const diffMs = now - d;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return d.toLocaleDateString([], { weekday: 'short' });
        return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
    };

    return (
        <div
            className={`chat-user-list ${isActive ? 'active' : ''}`}
            onClick={() => onClick(chat)}
            style={{ cursor: 'pointer' }}
        >
            <div className="d-flex align-items-center">
                <Avatar
                    src={avatar}
                    alt={name}
                    size="md"
                    showOnline={!isGroup}
                    userId={otherUser?.id}
                />
                <div className="users-list-body ms-2 flex-fill overflow-hidden">
                    <div className="d-flex justify-content-between">
                        <h5 className="text-truncate mb-0">{name}</h5>
                        <span className="chat-time text-nowrap ms-2 small" style={{color: '#888'}}>
                            {getTime()}
                        </span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-1">
                        <p className="text-truncate mb-0 small text-muted" style={{maxWidth: chat.unread_count > 0 ? 'calc(100% - 30px)' : '100%'}}>
                            {getLastMessage()}
                        </p>
                        <Badge count={chat.unread_count} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(ChatListItem);
