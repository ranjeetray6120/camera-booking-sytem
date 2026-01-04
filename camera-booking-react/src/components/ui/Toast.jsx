import React, { useState, useEffect, useCallback } from 'react';

const Toast = () => {
    const [toasts, setToasts] = useState([]);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    const showToast = useCallback((notification) => {
        const id = Date.now();
        setToasts(prev => [...prev, { ...notification, id }]);

        // Auto-remove after 5 seconds
        setTimeout(() => removeToast(id), 5000);
    }, [removeToast]);

    useEffect(() => {
        // Expose to window for global access (easy for context to call)
        window.showToast = showToast;
    }, [showToast]);

    if (toasts.length === 0) return null;

    return (
        <div className="fixed bottom-8 right-8 z-[9999] flex flex-col gap-4 max-w-sm w-full">
            {toasts.map(toast => (
                <div
                    key={toast.id}
                    className="glass-effect animate-slide-in-right p-4 rounded-2xl shadow-2xl border border-white/20 flex items-start gap-3 backdrop-blur-xl bg-white/70 dark:bg-black/70 overflow-hidden relative"
                >
                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 h-1 bg-indigo-500 animate-shrink-width" style={{ width: '100%' }}></div>

                    <div className={`mt-1 p-2 rounded-lg ${toast.type === 'SUCCESS' ? 'bg-green-100 text-green-600' :
                            toast.type === 'WARNING' ? 'bg-yellow-100 text-yellow-600' :
                                toast.type === 'DANGER' ? 'bg-red-100 text-red-600' :
                                    'bg-blue-100 text-blue-600'
                        }`}>
                        {toast.type === 'SUCCESS' ? '✅' : '🔔'}
                    </div>

                    <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate">{toast.title}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">{toast.message}</p>
                    </div>

                    <button
                        onClick={() => removeToast(toast.id)}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                    >
                        ✕
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Toast;
