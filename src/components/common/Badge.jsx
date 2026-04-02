import React from 'react';

const Badge = ({ count, className = '' }) => {
    if (!count || count <= 0) return null;
    return (
        <span className={`badge badge-success badge-pill ${className}`}>
            {count > 99 ? '99+' : count}
        </span>
    );
};

export default React.memo(Badge);
