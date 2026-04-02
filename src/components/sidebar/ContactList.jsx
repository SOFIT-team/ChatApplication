import React, { useState, useEffect } from 'react';
import Avatar from '../common/Avatar.jsx';
import LoadingSpinner from '../common/LoadingSpinner.jsx';
import { getAllUsers } from '../../services/api.js';
import { useChat } from '../../context/ChatContext.jsx';

const ContactList = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const { startPrivateChat } = useChat();

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            const data = await getAllUsers();
            setContacts(data);
        } catch (err) {
            console.error('Failed to load contacts:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleContactClick = async (contact) => {
        try {
            await startPrivateChat(contact.id);
        } catch (err) {
            console.error('Failed to start chat:', err);
        }
    };

    const filtered = searchTerm.trim()
        ? contacts.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
        : contacts;

    // Group contacts by first letter
    const grouped = {};
    filtered.forEach(c => {
        const letter = c.name.charAt(0).toUpperCase();
        if (!grouped[letter]) grouped[letter] = [];
        grouped[letter].push(c);
    });

    if (loading) return <LoadingSpinner text="Loading contacts..." />;

    return (
        <>
            <div className="search-wrap">
                <form>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search contacts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <span className="input-group-text">
                            <i className="ti ti-search"></i>
                        </span>
                    </div>
                </form>
            </div>
            <div className="sidebar-body chat-body" id="appCapsule">
                <div className="contact-list-view">
                    {Object.keys(grouped).sort().map(letter => (
                        <div key={letter}>
                            <div className="contact-letter px-3 py-1">
                                <span className="fw-bold text-primary">{letter}</span>
                            </div>
                            {grouped[letter].map(contact => (
                                <div
                                    key={contact.id}
                                    className="chat-user-list d-flex align-items-center"
                                    onClick={() => handleContactClick(contact)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <Avatar
                                        src={contact.avatar}
                                        alt={contact.name}
                                        size="md"
                                        showOnline
                                        userId={contact.id}
                                    />
                                    <div className="ms-2 overflow-hidden">
                                        <h5 className="text-truncate mb-0">{contact.name}</h5>
                                        <p className="text-muted small text-truncate mb-0">
                                            {contact.status_text || 'Hey there!'}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <div className="text-center py-4 text-muted">
                            <p className="small">No contacts found</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ContactList;
