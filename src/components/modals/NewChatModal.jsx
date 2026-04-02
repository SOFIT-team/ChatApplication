import React, { useState, useEffect } from 'react';
import Avatar from '../common/Avatar.jsx';
import { getAllUsers } from '../../services/api.js';
import { useChat } from '../../context/ChatContext.jsx';

const NewChatModal = () => {
    const [contacts, setContacts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const { startPrivateChat } = useChat();

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        setLoading(true);
        try {
            const data = await getAllUsers();
            setContacts(data);
        } catch (err) {
            console.error('Failed to load contacts:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = async (contact) => {
        try {
            await startPrivateChat(contact.id);
            // Close modal
            const modal = document.getElementById('new-chat');
            const bsModal = window.bootstrap?.Modal?.getInstance(modal);
            bsModal?.hide();
        } catch (err) {
            console.error('Error starting chat:', err);
        }
    };

    const filtered = searchTerm.trim()
        ? contacts.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
        : contacts;

    return (
        <div className="modal fade" id="new-chat" tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title"><i className="ti ti-message-plus me-2"></i>New Chat</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="modal-body">
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search contacts..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <span className="input-group-text"><i className="ti ti-search"></i></span>
                        </div>
                        {loading ? (
                            <div className="text-center py-3">
                                <div className="spinner-border spinner-border-sm text-primary"></div>
                            </div>
                        ) : (
                            <div className="contact-list-view" style={{ maxHeight: 400, overflowY: 'auto' }}>
                                {filtered.map(contact => (
                                    <div
                                        key={contact.id}
                                        className="chat-user-list d-flex align-items-center p-2"
                                        onClick={() => handleSelect(contact)}
                                        style={{ cursor: 'pointer', borderRadius: 8 }}
                                    >
                                        <Avatar src={contact.avatar} alt={contact.name} size="sm" showOnline userId={contact.id} />
                                        <div className="ms-2 overflow-hidden">
                                            <h6 className="mb-0 text-truncate">{contact.name}</h6>
                                            <small className="text-muted">{contact.status_text || 'Available'}</small>
                                        </div>
                                    </div>
                                ))}
                                {filtered.length === 0 && (
                                    <p className="text-center text-muted py-3">No contacts found</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewChatModal;
