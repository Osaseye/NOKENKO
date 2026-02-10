import { 
    collection, 
    addDoc, 
    query, 
    where, 
    orderBy, 
    limit, 
    getDocs,
    updateDoc,
    doc,
    serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase';

export interface Notification {
    id: string;
    userId: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    read: boolean;
    createdAt: any;
    link?: string;
}

const NOTIFICATIONS_COLLECTION = 'notifications';

export const createNotification = async (
    userId: string, 
    title: string, 
    message: string, 
    type: 'info' | 'success' | 'warning' | 'error' = 'info',
    link?: string
) => {
    try {
        await addDoc(collection(db, NOTIFICATIONS_COLLECTION), {
            userId,
            title,
            message,
            type,
            read: false,
            createdAt: serverTimestamp(),
            link
        });
    } catch (error) {
        console.error("Failed to create notification", error);
    }
};

export const getUserNotifications = async (userId: string, limitCount = 20) => {
    try {
        const q = query(
            collection(db, NOTIFICATIONS_COLLECTION),
            where("userId", "==", userId),
            orderBy("createdAt", "desc"),
            limit(limitCount)
        );
        
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Notification[];
    } catch (error) {
        console.error("Failed to fetch notifications", error);
        return [];
    }
};

export const markNotificationAsRead = async (notificationId: string) => {
    try {
        const notifRef = doc(db, NOTIFICATIONS_COLLECTION, notificationId);
        await updateDoc(notifRef, {
            read: true
        });
    } catch (error) {
        console.error("Failed to mark notification as read", error);
    }
};

export const markAllNotificationsAsRead = async (userId: string) => {
    try {
        const q = query(
            collection(db, NOTIFICATIONS_COLLECTION),
            where("userId", "==", userId),
            where("read", "==", false)
        );
        const snapshot = await getDocs(q);
        const batchPromises = snapshot.docs.map(d => 
            updateDoc(doc(db, NOTIFICATIONS_COLLECTION, d.id), { read: true })
        );
        await Promise.all(batchPromises);
    } catch (error) {
        console.error("Failed to mark all as read", error);
    }
};
