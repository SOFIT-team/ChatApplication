import React from 'react';

const LoadingSpinner = ({ text = 'Loading...' }) => {
    return (
        <div className="d-flex flex-column justify-content-center align-items-center py-5">
            <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">{text}</span>
            </div>
            <p className="text-muted small">{text}</p>
        </div>
    );
};

export default LoadingSpinner;
