import React, { useState, useEffect } from 'react';
import Avatar from '../common/Avatar.jsx';
import { getAllUsers } from '../../services/api.js';
import { useChat } from '../../context/ChatContext.jsx';
import { useNotification } from '../../context/NotificationContext.jsx';

const NewGroupModal = () => {
    const [contacts, setContacts] = useState([]);
    const [selectedIds, setSelectedIds] = useState([]);
    const [groupName, setGroupName] = useState('');
    const [step, setStep] = useState(1); // 1: select members, 2: name group
    const [creating, setCreating] = useState(false);
    const { startGroupChat } = useChat();
    const { addToast } = useNotification();

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            const data = await getAllUsers();
            setContacts(data);
        } catch (err) {
            console.error('Failed to load contacts:', err);
        }
    };

    const toggleMember = (id) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    const handleCreate = async () => {
        if (!groupName.trim() || selectedIds.length === 0) {
            addToast('Please enter a group name and select members', 'error');
            return;
        }
        setCreating(true);
        try {
            await startGroupChat(groupName.trim(), selectedIds);
            addToast('Group created!', 'success');
            // Reset & close
            setGroupName('');
            setSelectedIds([]);
            setStep(1);
            const modal = document.getElementById('new-group');
            const bsModal = window.bootstrap?.Modal?.getInstance(modal);
            bsModal?.hide();
        } catch (err) {
            addToast('Failed to create group', 'error');
        } finally {
            setCreating(false);
        }
    };

    const selectedContacts = contacts.filter(c => selectedIds.includes(c.id));

    return (
        <div className="modal fade" id="new-group" tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            <i className="ti ti-users-group me-2"></i>
                            {step === 1 ? 'Select Members' : 'Create Group'}
                        </h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="modal-body">
                        {step === 1 ? (
                            <>
                                {/* Selected members chips */}
                                {selectedIds.length > 0 && (
                                    <div className="d-flex flex-wrap gap-1 mb-3">
                                        {selectedContacts.map(c => (
                                            <span key={c.id} className="badge bg-primary d-flex align-items-center gap-1">
                                                {c.name}
                                                <i className="ti ti-x" style={{ cursor: 'pointer' }} onClick={() => toggleMember(c.id)}></i>
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <div style={{ maxHeight: 350, overflowY: 'auto' }}>
                                    {contacts.map(contact => (
                                        <div
                                            key={contact.id}
                                            className={`chat-user-list d-flex align-items-center p-2 ${selectedIds.includes(contact.id) ? 'bg-light' : ''}`}
                                            onClick={() => toggleMember(contact.id)}
                                            style={{ cursor: 'pointer', borderRadius: 8 }}
                                        >
                                            <div className="form-check me-2">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    checked={selectedIds.includes(contact.id)}
                                                    readOnly
                                                />
                                            </div>
                                            <Avatar src={contact.avatar} alt={contact.name} size="sm" />
                                            <div className="ms-2">
                                                <h6 className="mb-0">{contact.name}</h6>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="mb-3">
                                    <label className="form-label">Group Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter group name..."
                                        value={groupName}
                                        onChange={(e) => setGroupName(e.target.value)}
                                        autoFocus
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label text-muted small">
                                        {selectedIds.length} members selected
                                    </label>
                                    <div className="d-flex flex-wrap gap-1">
                                        {selectedContacts.map(c => (
                                            <span key={c.id} className="badge bg-light text-dark">{c.name}</span>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                    <div className="modal-footer">
                        {step === 1 ? (
                            <button
                                className="btn btn-primary"
                                disabled={selectedIds.length === 0}
                                onClick={() => setStep(2)}
                            >
                                Next <i className="ti ti-arrow-right ms-1"></i>
                            </button>
                        ) : (
                            <div className="d-flex gap-2 w-100">
                                <button className="btn btn-outline-secondary" onClick={() => setStep(1)}>
                                    <i className="ti ti-arrow-left me-1"></i>Back
                                </button>
                                <button
                                    className="btn btn-primary flex-fill"
                                    disabled={creating || !groupName.trim()}
                                    onClick={handleCreate}
                                >
                                    {creating ? 'Creating...' : 'Create Group'}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewGroupModal;
