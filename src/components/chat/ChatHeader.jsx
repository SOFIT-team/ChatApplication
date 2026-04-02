import React from 'react';
import Avatar from '../common/Avatar.jsx';
import { useSocket } from '../../context/SocketContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const ChatHeader = ({ chat, onVideoCall, onVoiceCall }) => {
    const { isUserOnline } = useSocket();
    const { user } = useAuth();

    if (!chat) return null;

    const isGroup = chat.type === 'group';
    const otherUser = chat.otherUser;
    const chatName = isGroup ? chat.name : (otherUser?.name || 'Unknown');
    const chatAvatar = isGroup ? (chat.avatar || '/assets/img/profiles/avatar-15.jpg') : (otherUser?.avatar || '/assets/img/profiles/avatar-16.jpg');
    const isOnline = !isGroup && otherUser ? isUserOnline(otherUser.id) : false;

    const getStatusText = () => {
        if (isGroup) {
            const count = chat.members?.length || 0;
            return `${count} members`;
        }
        return isOnline ? 'Online' : (otherUser?.last_seen ? `Last seen ${new Date(otherUser.last_seen).toLocaleString()}` : 'Offline');
    };

    return (
        <div className="chat-header">
            <div className="user-details">
                <div className="d-xl-none">
                    <a href="#" className="text-muted chat-close me-2" onClick={(e) => {
                        e.preventDefault();
                        // On mobile, go back to sidebar
                        document.querySelector('.sidebar-group')?.classList.remove('d-none');
                        document.querySelector('.chat')?.classList.remove('show');
                    }}>
                        <i className="fas fa-arrow-left"></i>
                    </a>
                </div>
                <Avatar
                    src={chatAvatar}
                    alt={chatName}
                    size="lg"
                    showOnline={!isGroup}
                    userId={otherUser?.id}
                />
                <div className="ms-2 overflow-hidden">
                    <h6>{chatName}</h6>
                    <span className="last-seen">{getStatusText()}</span>
                </div>
            </div>
            <div className="chat-options">
                <ul>
                    <li>
                        <a href="#" className="btn chat-search-btn" title="Search">
                            <i className="ti ti-search"></i>
                        </a>
                    </li>
                    {!isGroup && (
                        <>
                            <li>
                                <a href="#" className="btn" title="Video Call" onClick={(e) => { e.preventDefault(); onVideoCall?.(); }}>
                                    <i className="ti ti-video"></i>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="btn" title="Voice Call" onClick={(e) => { e.preventDefault(); onVoiceCall?.(); }}>
                                    <i className="ti ti-phone"></i>
                                </a>
                            </li>
                        </>
                    )}
                    <li>
                        <a href="#" className="btn no-bg" data-bs-toggle="dropdown">
                            <i className="ti ti-dots-vertical"></i>
                        </a>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                            <li><a className="dropdown-item" href="#"><i className="ti ti-x me-2"></i>Close Chat</a></li>
                            <li><a className="dropdown-item" href="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</a></li>
                            <li><a className="dropdown-item" href="#"><i className="ti ti-clear-all me-2"></i>Clear Messages</a></li>
                            <li><a className="dropdown-item" href="#"><i className="ti ti-trash me-2"></i>Delete Chat</a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default React.memo(ChatHeader);
