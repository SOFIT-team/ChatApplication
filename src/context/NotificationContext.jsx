import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

const NotificationContext = createContext(null);

let toastId = 0;

export function NotificationProvider({ children }) {
    const [toasts, setToasts] = useState([]);
    const [soundEnabled, setSoundEnabled] = useState(() => {
        return localStorage.getItem('notificationSound') !== 'disabled';
    });
    const audioRef = useRef(null);

    useEffect(() => {
        localStorage.setItem('notificationSound', soundEnabled ? 'enabled' : 'disabled');
    }, [soundEnabled]);

    const addToast = useCallback((message, type = 'info', duration = 4000) => {
        const id = ++toastId;
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, duration);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    const playSound = useCallback(() => {
        if (soundEnabled && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => { /* autoplay blocked */ });
        }
    }, [soundEnabled]);

    const requestBrowserPermission = useCallback(async () => {
        if ('Notification' in window && Notification.permission === 'default') {
            await Notification.requestPermission();
        }
    }, []);

    const showBrowserNotification = useCallback((title, body, icon) => {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body, icon });
        }
    }, []);

    return (
        <NotificationContext.Provider value={{
            toasts, addToast, removeToast,
            playSound, soundEnabled, setSoundEnabled,
            requestBrowserPermission, showBrowserNotification
        }}>
            {children}
            {/* Notification sound */}
            <audio ref={audioRef} preload="auto">
                <source src="/assets/img/audio/notification.mp3" type="audio/mpeg" />
            </audio>
            {/* Toast container */}
            {toasts.length > 0 && (
                <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 9999 }}>
                    {toasts.map(toast => (
                        <div key={toast.id}
                            className={`toast show align-items-center text-white bg-${toast.type === 'error' ? 'danger' : toast.type === 'success' ? 'success' : 'primary'} border-0 mb-2`}
                            role="alert"
                        >
                            <div className="d-flex">
                                <div className="toast-body">{toast.message}</div>
                                <button type="button"
                                    className="btn-close btn-close-white me-2 m-auto"
                                    onClick={() => removeToast(toast.id)}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (!context) throw new Error('useNotification must be used within a NotificationProvider');
    return context;
}

export default NotificationContext;
