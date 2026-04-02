import React from 'react';
import ChatList from './sidebar/ChatList.jsx';
import ContactList from './sidebar/ContactList.jsx';
import ProfilePanel from './sidebar/ProfilePanel.jsx';
import SettingsPanel from './sidebar/SettingsPanel.jsx';
import { useChat } from '../context/ChatContext.jsx';

const SidebarGroup = () => {
    const { sidebarTab, setSidebarTab } = useChat();

    const renderContent = () => {
        switch (sidebarTab) {
            case 'contacts':
                return (
                    <>
                        <div className="chat-header-top d-flex align-items-center justify-content-between px-3 py-3">
                            <h5 className="mb-0">Contacts</h5>
                        </div>
                        <ContactList />
                    </>
                );
            case 'groups':
                return (
                    <>
                        <div className="chat-header-top d-flex align-items-center justify-content-between px-3 py-3">
                            <h5 className="mb-0">Groups</h5>
                            <a href="#" className="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#new-group">
                                <i className="ti ti-plus me-1"></i>New
                            </a>
                        </div>
                        <ChatList filter="groups" />
                    </>
                );
            case 'profile':
                return (
                    <>
                        <div className="chat-header-top d-flex align-items-center justify-content-between px-3 py-3">
                            <h5 className="mb-0">My Profile</h5>
                        </div>
                        <ProfilePanel />
                    </>
                );
            case 'settings':
                return (
                    <>
                        <div className="chat-header-top d-flex align-items-center justify-content-between px-3 py-3">
                            <h5 className="mb-0">Settings</h5>
                        </div>
                        <SettingsPanel />
                    </>
                );
            case 'calls':
                return (
                    <>
                        <div className="chat-header-top d-flex align-items-center justify-content-between px-3 py-3">
                            <h5 className="mb-0">Calls</h5>
                        </div>
                        <div className="sidebar-body chat-body p-3 text-center text-muted">
                            <i className="ti ti-phone-call fs-1 mb-2 d-block"></i>
                            <p>Call history will appear here</p>
                        </div>
                    </>
                );
            case 'chats':
            default:
                return (
                    <>
                        <div className="chat-header-top d-flex align-items-center justify-content-between px-3 py-3">
                            <h5 className="mb-0">Chats</h5>
                            <div className="d-flex gap-2">
                                <a href="#" className="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#new-chat" title="New Chat">
                                    <i className="ti ti-message-plus"></i>
                                </a>
                                <a href="#" className="btn btn-sm btn-outline-primary" data-bs-toggle="modal" data-bs-target="#new-group" title="New Group">
                                    <i className="ti ti-users-plus"></i>
                                </a>
                            </div>
                        </div>
                        <ChatList filter="all" />
                    </>
                );
        }
    };

    return (
        <div className="sidebar-group">
            <div className="sidebar">
                <div className="sidebar-content active" id="chats-sidebar">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default SidebarGroup;