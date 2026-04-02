import React from 'react';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useNotification } from '../../context/NotificationContext.jsx';

const SettingsPanel = () => {
    const { darkMode, toggleTheme } = useTheme();
    const { soundEnabled, setSoundEnabled, requestBrowserPermission } = useNotification();

    return (
        <div className="sidebar-body chat-body p-3">
            <h5 className="mb-4"><i className="ti ti-settings me-2"></i>Settings</h5>

            {/* Appearance */}
            <div className="mb-4">
                <h6 className="text-muted mb-3">Appearance</h6>
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span><i className="ti ti-moon me-2"></i>Dark Mode</span>
                    <div className="form-check form-switch">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            checked={darkMode}
                            onChange={toggleTheme}
                            id="darkModeToggle"
                        />
                    </div>
                </div>
            </div>

            <hr />

            {/* Notifications */}
            <div className="mb-4">
                <h6 className="text-muted mb-3">Notifications</h6>
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span><i className="ti ti-volume me-2"></i>Notification Sound</span>
                    <div className="form-check form-switch">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            checked={soundEnabled}
                            onChange={() => setSoundEnabled(!soundEnabled)}
                            id="soundToggle"
                        />
                    </div>
                </div>
                <button
                    className="btn btn-sm btn-outline-primary w-100 mt-2"
                    onClick={requestBrowserPermission}
                >
                    <i className="ti ti-bell me-1"></i>Enable Browser Notifications
                </button>
            </div>

            <hr />

            {/* About */}
            <div className="mb-4">
                <h6 className="text-muted mb-3">About</h6>
                <div className="text-center text-muted small">
                    <p className="mb-1">DreamsChat v2.0</p>
                    <p className="mb-1">Real-time messaging with WebRTC</p>
                    <p>Built with React + Node.js + Socket.io</p>
                </div>
            </div>
        </div>
    );
};

export default SettingsPanel;
