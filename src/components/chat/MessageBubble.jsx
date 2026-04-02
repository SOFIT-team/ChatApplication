import React from 'react';
import FilePreview from '../common/FilePreview.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const MessageBubble = ({ message, isGroup = false }) => {
    const { user } = useAuth();
    const isMine = message.sender_id === user?.id;

    const formatTime = (dateStr) => {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const getStatusIcon = () => {
        switch (message.status) {
            case 'seen': return <span className="msg-read success"><i className="ti ti-checks"></i></span>;
            case 'delivered': return <span className="msg-read"><i className="ti ti-checks"></i></span>;
            default: return <span className="msg-read"><i className="ti ti-check"></i></span>;
        }
    };

    const senderName = isMine ? 'You' : (message.sender_name || 'Unknown');
    const senderAvatar = isMine ? (user?.avatar || '/assets/img/profiles/avatar-16.jpg') : (message.sender_avatar || '/assets/img/profiles/avatar-16.jpg');

    return (
        <div className={`chats ${isMine ? 'chats-right' : ''}`}>
            {!isMine && (
                <div className="chat-avatar">
                    <img src={senderAvatar} className="rounded-circle" alt={senderName} />
                </div>
            )}
            <div className="chat-content">
                <div className={`chat-profile-name ${isMine ? 'text-end' : ''}`}>
                    <h6>
                        {isGroup || !isMine ? senderName : 'You'}
                        <i className="ti ti-circle-filled fs-7 mx-2"></i>
                        <span className="chat-time">{formatTime(message.created_at)}</span>
                        {isMine && getStatusIcon()}
                    </h6>
                </div>
                <div className="chat-info">
                    {isMine && (
                        <div className="chat-actions">
                            <a href="#" data-bs-toggle="dropdown">
                                <i className="ti ti-dots-vertical"></i>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li><a className="dropdown-item" href="#"><i className="ti ti-corner-up-left me-2"></i>Reply</a></li>
                                <li><a className="dropdown-item" href="#"><i className="ti ti-file-export me-2"></i>Copy</a></li>
                                <li><a className="dropdown-item" href="#"><i className="ti ti-trash me-2"></i>Delete</a></li>
                            </ul>
                        </div>
                    )}
                    <div className="message-content">
                        {/* File attachment */}
                        {message.file_url && (
                            <FilePreview
                                fileUrl={message.file_url}
                                fileType={message.file_type}
                                fileName={message.file_name}
                            />
                        )}
                        {/* Text message */}
                        {message.message && <span>{message.message}</span>}
                    </div>
                    {!isMine && (
                        <div className="chat-actions">
                            <a href="#" data-bs-toggle="dropdown">
                                <i className="ti ti-dots-vertical"></i>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li><a className="dropdown-item" href="#"><i className="ti ti-corner-up-left me-2"></i>Reply</a></li>
                                <li><a className="dropdown-item" href="#"><i className="ti ti-file-export me-2"></i>Copy</a></li>
                                <li><a className="dropdown-item" href="#"><i className="ti ti-heart me-2"></i>Favourite</a></li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
            {isMine && (
                <div className="chat-avatar">
                    <img src={senderAvatar} className="rounded-circle dreams_chat" alt="You" />
                </div>
            )}
        </div>
    );
};

export default React.memo(MessageBubble);
