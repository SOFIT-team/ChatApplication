import React from 'react';

const TypingIndicator = ({ userName }) => {
    return (
        <div className="chats">
            <div className="chat-avatar">
                <span className="avatar avatar-sm">
                    <i className="ti ti-dots fs-6 text-muted"></i>
                </span>
            </div>
            <div className="chat-content">
                <div className="message-content typing-indicator">
                    <span className="text-muted small">
                        {userName || 'Someone'} is typing
                        <span className="typing-dots">
                            <span>.</span><span>.</span><span>.</span>
                        </span>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default React.memo(TypingIndicator);
