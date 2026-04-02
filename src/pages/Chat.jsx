import React from 'react';
import ChatHeader from '../components/chat/ChatHeader.jsx';
import ChatBody from '../components/chat/ChatBody.jsx';
import ChatFooter from '../components/chat/ChatFooter.jsx';
import { useChat } from '../context/ChatContext.jsx';
import { useWebRTC } from '../hooks/useWebRTC.js';
import VideoCallModal from '../components/calls/VideoCallModal.jsx';

const Chat = () => {
    const { activeChat } = useChat();
    const webrtc = useWebRTC();

    const handleVideoCall = () => {
        if (activeChat?.otherUser) {
            webrtc.initiateCall(activeChat.otherUser, 'video');
        }
    };

    const handleVoiceCall = () => {
        if (activeChat?.otherUser) {
            webrtc.initiateCall(activeChat.otherUser, 'voice');
        }
    };

    // No active chat - show welcome screen
    if (!activeChat) {
        return (
            <>
                <div className="chat chat-messages d-flex align-items-center justify-content-center" id="middle">
                    <div className="welcome-content text-center">
                        <div className="welcome-info">
                            <div className="welcome-box bg-white d-inline-flex align-items-center p-3 rounded-3 shadow-sm mb-3">
                                <span className="avatar avatar-md me-2">
                                    <img src="/assets/img/logo-small.png" alt="DreamsChat"
                                        className="rounded-circle"
                                        onError={(e) => { e.target.src = '/assets/img/profiles/avatar-16.jpg'; }}
                                    />
                                </span>
                                <h6 className="mb-0">Welcome to DreamsChat! 👋</h6>
                            </div>
                            <p className="text-muted mb-4">Select a chat or start a new conversation</p>
                            <div className="d-flex gap-2 justify-content-center">
                                <a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#new-chat">
                                    <i className="ti ti-message-plus me-2"></i>New Chat
                                </a>
                                <a href="#" className="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#new-group">
                                    <i className="ti ti-users-plus me-2"></i>New Group
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* WebRTC call modal (can still receive calls) */}
                <VideoCallModal {...webrtc} />
            </>
        );
    }

    return (
        <>
            <div className="chat chat-messages show" id="middle">
                <div>
                    <ChatHeader
                        chat={activeChat}
                        onVideoCall={handleVideoCall}
                        onVoiceCall={handleVoiceCall}
                    />
                    <ChatBody />
                    <ChatFooter />
                </div>
            </div>

            {/* WebRTC call modal */}
            <VideoCallModal {...webrtc} />
        </>
    );
};

export default Chat;
