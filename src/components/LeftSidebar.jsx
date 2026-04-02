import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useChat } from '../context/ChatContext.jsx';

const LeftSidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { darkMode, setDarkMode } = useTheme();
    const { sidebarTab, setSidebarTab } = useChat();

    const handleLogout = (e) => {
        e.preventDefault();
        logout();
        navigate('/signin');
    };

    const handleTabClick = (tab) => (e) => {
        e.preventDefault();
        setSidebarTab(tab);
        // Navigate to chat if not already there
        if (location.pathname !== '/chat' && !location.pathname.startsWith('/chat/')) {
            navigate('/chat');
        }
    };

    const isActiveTab = (tab) => sidebarTab === tab ? 'active' : '';

    return (
        <div className="sidebar-menu">
            <div className="logo">
                <Link to="/chat" className="logo-normal">
                    <img src="/assets/img/logo.svg" alt="Logo" />
                </Link>
            </div>
            <div className="menu-wrap">
                <div className="main-menu">
                    <ul className="nav">
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Chats" className="tooltip-primary">
                            <a href="#" className={`nav-link ${isActiveTab('chats')}`} onClick={handleTabClick('chats')}>
                                <i className="ti ti-message-2-heart"></i>
                            </a>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Contacts" className="tooltip-primary">
                            <a href="#" className={`nav-link ${isActiveTab('contacts')}`} onClick={handleTabClick('contacts')}>
                                <i className="ti ti-user-shield"></i>
                            </a>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Groups" className="tooltip-primary">
                            <a href="#" className={`nav-link ${isActiveTab('groups')}`} onClick={handleTabClick('groups')}>
                                <i className="ti ti-users-group"></i>
                            </a>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Calls" className="tooltip-primary">
                            <a href="#" className={`nav-link ${isActiveTab('calls')}`} onClick={handleTabClick('calls')}>
                                <i className="ti ti-phone-call"></i>
                            </a>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Profile" className="tooltip-primary">
                            <a href="#" className={`nav-link ${isActiveTab('profile')}`} onClick={handleTabClick('profile')}>
                                <i className="ti ti-user-circle"></i>
                            </a>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Settings" className="tooltip-primary">
                            <a href="#" className={`nav-link ${isActiveTab('settings')}`} onClick={handleTabClick('settings')}>
                                <i className="ti ti-settings"></i>
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="profile-menu">
                    <ul>
                        <li>
                            <a href="#" onClick={(e) => { e.preventDefault(); setDarkMode(!darkMode); }} className="dark-mode-toggle">
                                <i className={`ti ${darkMode ? 'ti-sun' : 'ti-moon'}`}></i>
                            </a>
                        </li>
                        <li>
                            <div className="dropdown">
                                <a href="#" className="avatar avatar-md" data-bs-toggle="dropdown">
                                    <img
                                        src={user?.avatar || '/assets/img/profiles/avatar-16.jpg'}
                                        alt={user?.name || 'Profile'}
                                        className="rounded-circle"
                                    />
                                </a>
                                <div className="dropdown-menu dropdown-menu-end p-3">
                                    <div className="dropdown-item text-muted small mb-1" style={{ pointerEvents: 'none' }}>
                                        <i className="ti ti-user me-2"></i>{user?.name || 'User'}
                                    </div>
                                    <hr className="dropdown-divider" />
                                    <a href="#" className="dropdown-item" onClick={handleLogout}>
                                        <i className="ti ti-logout-2 me-2"></i>Logout
                                    </a>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default LeftSidebar;
