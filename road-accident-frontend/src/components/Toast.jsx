import React, { useEffect } from 'react';

export default function Toast({ toasts, onDismiss }) {
    return (
        <div className="toast-container" id="toast-container">
            {toasts.map(toast => (
                <ToastItem 
                    key={toast.id} 
                    toast={toast} 
                    onDismiss={onDismiss} 
                />
            ))}
        </div>
    );
}

function ToastItem({ toast, onDismiss }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onDismiss(toast.id);
        }, 3000);
        return () => clearTimeout(timer);
    }, [toast.id, onDismiss]);

    return (
        <div className="toast">
            <i className="fa-solid fa-circle-check" style={{ color: 'var(--success)', marginRight: '8px' }}></i>
            {toast.message}
        </div>
    );
}
