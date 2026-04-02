import React from 'react';

const Status = () => {
    return (
        <div className="chat chat-messages show" id="middle">
            <div className="chat-header">
                <div className="user-details">
                    <div className="d-lg-none">
                        <ul className="list-inline mt-2 me-2">
                            <li className="list-inline-item">
                                <a className="text-muted px-0 left_sides" href="#" data-chat="open">
                                    <i className="fas fa-arrow-left"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h5>Status</h5>
                    </div>
                </div>
            </div>
            <div className="chat-body">
                <div className="messages">
                    <div className="text-center mt-5">
                        <div className="avatar avatar-xxl mb-3">
                            <img src="/assets/img/profiles/avatar-16.jpg" className="rounded-circle" alt="image" />
                        </div>
                        <h5 className="mb-2">My Status</h5>
                        <p className="text-muted">Click on a contact to view their status update.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Status;