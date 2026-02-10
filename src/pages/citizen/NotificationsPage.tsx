import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { getUserNotifications, markNotificationAsRead, markAllNotificationsAsRead } from '@/services/db/notificationService';
import type { Notification } from '@/services/db/notificationService';
import toast from 'react-hot-toast';

export const NotificationsPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (currentUser?.uid) {
            loadNotifications();
        }
    }, [currentUser]);

    const loadNotifications = async () => {
        if (!currentUser?.uid) return;
        setIsLoading(true);
        try {
            const data = await getUserNotifications(currentUser.uid);
            setNotifications(data);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRead = async (notif: Notification) => {
        if (!notif.read && currentUser) {
            await markNotificationAsRead(notif.id);
            setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, read: true } : n));
        }
        if (notif.link) {
            navigate(notif.link);
        }
    };

    const handleMarkAllRead = async () => {
        if (!currentUser) return;
        await markAllNotificationsAsRead(currentUser.uid);
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        toast.success("All marked as read");
    };

    return (
        <div className="flex-1 max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 font-display">Notifications</h2>
                    <p className="text-sm text-slate-500 mt-1">Updates on your digital twin and health records.</p>
                </div>
                {notifications.some(n => !n.read) && (
                    <button 
                        onClick={handleMarkAllRead}
                        className="text-sm font-bold text-primary hover:text-blue-700 transition-colors"
                    >
                        Mark all as read
                    </button>
                )}
            </div>

            {isLoading ? (
                <div className="flex justify-center py-12">
                   <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                </div>
            ) : notifications.length > 0 ? (
                <div className="space-y-4">
                    {notifications.map(notif => (
                        <div 
                            key={notif.id}
                            onClick={() => handleRead(notif)}
                            className={`
                                p-4 rounded-2xl border transition-all cursor-pointer flex gap-4
                                ${notif.read ? 'bg-white border-slate-200' : 'bg-blue-50/50 border-blue-100 shadow-sm'}
                                hover:border-primary/30
                            `}
                        >
                            <div className={`
                                mt-1 w-10 h-10 rounded-full flex items-center justify-center shrink-0
                                ${notif.type === 'success' ? 'bg-green-100 text-green-600' : 
                                  notif.type === 'warning' ? 'bg-amber-100 text-amber-600' : 
                                  'bg-blue-100 text-blue-600'}
                            `}>
                                <span className="material-symbols-outlined">
                                    {notif.type === 'success' ? 'check_circle' : 
                                     notif.type === 'warning' ? 'warning' : 'info'}
                                </span>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className={`font-bold ${notif.read ? 'text-slate-700' : 'text-slate-900'}`}>
                                        {notif.title}
                                    </h4>
                                    <span className="text-xs text-slate-400 whitespace-nowrap ml-2">
                                        {notif.createdAt?.seconds ? new Date(notif.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                                    </span>
                                </div>
                                <p className={`text-sm mt-1 leading-relaxed ${notif.read ? 'text-slate-500' : 'text-slate-700'}`}>
                                    {notif.message}
                                </p>
                                {!notif.read && (
                                    <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
                                        New
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 border-dashed">
                    <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">notifications_off</span>
                    <p className="text-slate-500 font-medium">No notifications yet</p>
                </div>
            )}
        </div>
    );
};
