import React, { useState } from 'react';
import Avatar from '../common/Avatar.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { updateProfile, changePassword } from '../../services/api.js';
import { useNotification } from '../../context/NotificationContext.jsx';

const ProfilePanel = () => {
    const { user, updateUser } = useAuth();
    const { addToast } = useNotification();
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [statusText, setStatusText] = useState(user?.status_text || '');
    const [saving, setSaving] = useState(false);

    // Password change
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        setSaving(true);
        try {
            const updated = await updateProfile({ name: name.trim(), status_text: statusText.trim() });
            updateUser(updated);
            addToast('Profile updated!', 'success');
            setEditing(false);
        } catch (err) {
            addToast(err.message || 'Failed to update profile', 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (!oldPassword || !newPassword || newPassword.length < 6) {
            addToast('Password must be at least 6 characters', 'error');
            return;
        }
        try {
            await changePassword(oldPassword, newPassword);
            addToast('Password updated!', 'success');
            setOldPassword('');
            setNewPassword('');
            setShowPasswordForm(false);
        } catch (err) {
            addToast(err.message || 'Failed to change password', 'error');
        }
    };

    return (
        <div className="sidebar-body chat-body p-3">
            <div className="text-center mb-4">
                <Avatar
                    src={user?.avatar}
                    alt={user?.name}
                    size="xl"
                    className="mx-auto mb-3"
                />
                {!editing ? (
                    <>
                        <h5>{user?.name}</h5>
                        <p className="text-muted small">{user?.status_text || 'Hey there!'}</p>
                        <p className="text-muted small"><i className="ti ti-mail me-1"></i>{user?.email}</p>
                        <button className="btn btn-sm btn-outline-primary" onClick={() => setEditing(true)}>
                            <i className="ti ti-edit me-1"></i>Edit Profile
                        </button>
                    </>
                ) : (
                    <form onSubmit={handleSaveProfile}>
                        <div className="mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Status message"
                                value={statusText}
                                onChange={(e) => setStatusText(e.target.value)}
                            />
                        </div>
                        <div className="d-flex gap-2 justify-content-center">
                            <button type="submit" className="btn btn-sm btn-primary" disabled={saving}>
                                {saving ? 'Saving...' : 'Save'}
                            </button>
                            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setEditing(false)}>
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <hr />

            {/* Info sections */}
            <div className="px-2">
                <h6 className="mb-3"><i className="ti ti-info-circle me-2"></i>About</h6>
                <div className="mb-2">
                    <small className="text-muted d-block">Name</small>
                    <span>{user?.name}</span>
                </div>
                <div className="mb-2">
                    <small className="text-muted d-block">Email</small>
                    <span>{user?.email}</span>
                </div>
                <div className="mb-2">
                    <small className="text-muted d-block">Status</small>
                    <span>{user?.status_text || 'Available'}</span>
                </div>
                <div className="mb-2">
                    <small className="text-muted d-block">Member since</small>
                    <span>{user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</span>
                </div>
            </div>

            <hr />

            {/* Change Password */}
            <div className="px-2">
                {!showPasswordForm ? (
                    <button
                        className="btn btn-sm btn-outline-secondary w-100"
                        onClick={() => setShowPasswordForm(true)}
                    >
                        <i className="ti ti-lock me-1"></i>Change Password
                    </button>
                ) : (
                    <form onSubmit={handleChangePassword}>
                        <h6 className="mb-2">Change Password</h6>
                        <div className="mb-2">
                            <input
                                type="password"
                                className="form-control form-control-sm"
                                placeholder="Current password"
                                value={oldPassword}
                                onChange={(e) => setOldPassword(e.target.value)}
                            />
                        </div>
                        <div className="mb-2">
                            <input
                                type="password"
                                className="form-control form-control-sm"
                                placeholder="New password (min 6 chars)"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </div>
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-sm btn-primary">Update</button>
                            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setShowPasswordForm(false)}>
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ProfilePanel;
