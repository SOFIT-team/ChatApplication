import React, { useState, useMemo } from 'react';
import ChatListItem from './ChatListItem.jsx';
import LoadingSpinner from '../common/LoadingSpinner.jsx';
import { useChat } from '../../context/ChatContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const ChatList = ({ filter = 'all' }) => {
    const { chats, activeChat, selectChat, loadingChats } = useChat();
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredChats = useMemo(() => {
        let result = chats;

        // Filter by type
        if (filter === 'groups') {
            result = result.filter(c => c.type === 'group');
        } else if (filter === 'private') {
            result = result.filter(c => c.type === 'private');
        } else if (filter === 'unread') {
            result = result.filter(c => c.unread_count > 0);
        }

        // Search filter
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            result = result.filter(c => {
                if (c.type === 'group') return c.name?.toLowerCase().includes(term);
                return c.otherUser?.name?.toLowerCase().includes(term);
            });
        }

        return result;
    }, [chats, filter, searchTerm]);

    if (loadingChats) {
        return <LoadingSpinner text="Loading chats..." />;
    }

    return (
        <>
            {/* Search */}
            <div className="search-wrap">
                <form>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search chats..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <span className="input-group-text">
                            <i className="ti ti-search"></i>
                        </span>
                    </div>
                </form>
            </div>

            {/* Filter tabs */}
            <div className="chat-pin-head d-flex align-items-center gap-2 flex-wrap px-3 py-2">
                <span className={`badge ${filter === 'all' ? 'bg-primary' : 'bg-light text-dark'}`}>
                    All ({chats.length})
                </span>
                <span className={`badge ${filter === 'unread' ? 'bg-primary' : 'bg-light text-dark'}`}>
                    Unread ({chats.filter(c => c.unread_count > 0).length})
                </span>
                <span className={`badge ${filter === 'groups' ? 'bg-primary' : 'bg-light text-dark'}`}>
                    Groups ({chats.filter(c => c.type === 'group').length})
                </span>
            </div>

            {/* Chat list */}
            <div className="chat-users-wrap">
                {filteredChats.length === 0 ? (
                    <div className="text-center py-4 text-muted">
                        <i className="ti ti-message-off fs-1 mb-2 d-block"></i>
                        <p className="small">No chats found</p>
                    </div>
                ) : (
                    filteredChats.map(chat => (
                        <ChatListItem
                            key={chat.id}
                            chat={chat}
                            isActive={activeChat?.id === chat.id}
                            onClick={selectChat}
                            currentUserId={user?.id}
                        />
                    ))
                )}
            </div>
        </>
    );
};

export default ChatList;
