import React from 'react';

const AllCalls = () => {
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
                        <h5>All Calls</h5>
                    </div>
                </div>
            </div>
            <div className="chat-body">
                <div className="messages">
                    <div className="text-center mt-5">
                        <div className="avatar avatar-xxl mb-3">
                            <div className="avatar-title rounded-circle bg-primary-transparent text-primary">
                                <i className="ti ti-phone-call fs-30"></i>
                            </div>
                        </div>
                        <h5 className="mb-2">Call Log</h5>
                        <p className="text-muted">Select a call to view details or start a new call.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AllCalls;