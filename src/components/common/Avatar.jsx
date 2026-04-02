import React from 'react';
import { useSocket } from '../../context/SocketContext.jsx';

const Avatar = ({ src, alt, size = 'md', showOnline = false, userId = null, className = '' }) => {
    const { isUserOnline } = useSocket();
    const isOnline = userId ? isUserOnline(userId) : false;
    const showIndicator = showOnline && userId;

    return (
        <div className={`avatar avatar-${size} ${showIndicator && isOnline ? 'online' : ''} ${className}`}>
            <img
                src={src || '/assets/img/profiles/avatar-16.jpg'}
                alt={alt || 'avatar'}
                className="rounded-circle"
                onError={(e) => { e.target.src = '/assets/img/profiles/avatar-16.jpg'; }}
            />
        </div>
    );
};

export default React.memo(Avatar);
