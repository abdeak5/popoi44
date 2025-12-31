// Firebase Orders & Messaging Service
import {
    collection,
    doc,
    addDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    onSnapshot,
    serverTimestamp
} from 'firebase/firestore'
import { db } from './config'

// =====================
// نظام الطلبات
// =====================

// إنشاء طلب جديد
export const createOrder = async (orderData) => {
    try {
        const orderId = 'ORD-' + Date.now().toString(36).toUpperCase()

        const docRef = await addDoc(collection(db, 'orders'), {
            orderId,
            ...orderData,
            status: 'pending',
            messages: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        })

        return { id: docRef.id, orderId, ...orderData, status: 'pending' }
    } catch (error) {
        console.error('Error creating order:', error)
        throw error
    }
}

// الحصول على جميع الطلبات
export const getAllOrders = async () => {
    try {
        const snapshot = await getDocs(collection(db, 'orders'))
        const orders = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }))
        // ترتيب يدوي
        return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } catch (error) {
        console.error('Error getting orders:', error)
        return []
    }
}

// الحصول على طلبات المستخدم
export const getUserOrders = async (userEmail) => {
    try {
        const q = query(collection(db, 'orders'), where('email', '==', userEmail))
        const snapshot = await getDocs(q)
        const orders = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }))
        return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } catch (error) {
        console.error('Error getting user orders:', error)
        return []
    }
}

// الحصول على طلب واحد
export const getOrderById = async (orderId) => {
    try {
        const docRef = doc(db, 'orders', orderId)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() }
        }
        return null
    } catch (error) {
        console.error('Error getting order:', error)
        return null
    }
}

// تحديث حالة الطلب
export const updateOrderStatus = async (orderId, newStatus) => {
    try {
        const docRef = doc(db, 'orders', orderId)

        const statusMessages = {
            approved: 'تم قبول طلبك وسنبدأ العمل عليه قريباً',
            progress: 'بدأنا العمل على طلبك',
            completed: 'تم إكمال طلبك بنجاح! شكراً لك',
            rejected: 'للأسف تم رفض طلبك. تواصل معنا للمزيد من التفاصيل'
        }

        const order = await getOrderById(orderId)
        let messages = order?.messages || []

        if (statusMessages[newStatus]) {
            messages.push({
                id: Date.now(),
                sender: 'system',
                senderName: 'النظام',
                content: statusMessages[newStatus],
                isSystem: true,
                timestamp: new Date().toISOString()
            })
        }

        await updateDoc(docRef, {
            status: newStatus,
            messages,
            updatedAt: new Date().toISOString()
        })

        return true
    } catch (error) {
        console.error('Error updating order status:', error)
        return false
    }
}

// إضافة رسالة للطلب
export const addMessage = async (orderId, messageData) => {
    try {
        const docRef = doc(db, 'orders', orderId)
        const order = await getOrderById(orderId)

        const message = {
            id: Date.now(),
            ...messageData,
            timestamp: new Date().toISOString(),
            read: false
        }

        const messages = order?.messages || []
        messages.push(message)

        await updateDoc(docRef, {
            messages,
            updatedAt: new Date().toISOString()
        })

        return message
    } catch (error) {
        console.error('Error adding message:', error)
        return null
    }
}

// حذف طلب
export const deleteOrder = async (orderId) => {
    try {
        await deleteDoc(doc(db, 'orders', orderId))
        return true
    } catch (error) {
        console.error('Error deleting order:', error)
        return false
    }
}

// الاستماع للتغييرات في الوقت الفعلي
export const subscribeToOrders = (callback, userEmail = null) => {
    try {
        let q = collection(db, 'orders')

        if (userEmail) {
            q = query(collection(db, 'orders'), where('email', '==', userEmail))
        }

        return onSnapshot(q, (snapshot) => {
            const orders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            // ترتيب يدوي
            orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            callback(orders)
        }, (error) => {
            console.error('Subscribe error:', error)
            callback([])
        })
    } catch (error) {
        console.error('Error subscribing to orders:', error)
        return () => { }
    }
}

// =====================
// نظام التذاكر
// =====================

export const createTicket = async (ticketData) => {
    try {
        const ticketId = 'TKT-' + Date.now().toString(36).toUpperCase()

        const docRef = await addDoc(collection(db, 'tickets'), {
            ticketId,
            ...ticketData,
            status: 'open',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        })

        return { id: docRef.id, ticketId, ...ticketData, status: 'open' }
    } catch (error) {
        console.error('Error creating ticket:', error)
        throw error
    }
}

export const getAllTickets = async () => {
    try {
        const snapshot = await getDocs(collection(db, 'tickets'))
        const tickets = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }))
        return tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } catch (error) {
        console.error('Error getting tickets:', error)
        return []
    }
}

export const getUserTickets = async (userEmail) => {
    try {
        const q = query(collection(db, 'tickets'), where('userEmail', '==', userEmail))
        const snapshot = await getDocs(q)
        const tickets = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }))
        return tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } catch (error) {
        console.error('Error getting user tickets:', error)
        return []
    }
}

export const addTicketMessage = async (ticketId, messageData) => {
    try {
        const docRef = doc(db, 'tickets', ticketId)
        const ticketSnap = await getDoc(docRef)

        if (!ticketSnap.exists()) return null

        const message = {
            id: Date.now(),
            ...messageData,
            timestamp: new Date().toISOString()
        }

        const messages = ticketSnap.data().messages || []
        messages.push(message)

        await updateDoc(docRef, {
            messages,
            updatedAt: new Date().toISOString()
        })

        return message
    } catch (error) {
        console.error('Error adding ticket message:', error)
        return null
    }
}

export const closeTicket = async (ticketId) => {
    try {
        await updateDoc(doc(db, 'tickets', ticketId), {
            status: 'closed',
            updatedAt: new Date().toISOString()
        })
        return true
    } catch (error) {
        console.error('Error closing ticket:', error)
        return false
    }
}

export const subscribeToTickets = (callback, userEmail = null) => {
    try {
        let q = collection(db, 'tickets')

        if (userEmail) {
            q = query(collection(db, 'tickets'), where('userEmail', '==', userEmail))
        }

        return onSnapshot(q, (snapshot) => {
            const tickets = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            callback(tickets)
        }, (error) => {
            console.error('Subscribe tickets error:', error)
            callback([])
        })
    } catch (error) {
        console.error('Error subscribing to tickets:', error)
        return () => { }
    }
}

// =====================
// الإحصائيات
// =====================

export const getStats = async () => {
    try {
        const orders = await getAllOrders()
        const tickets = await getAllTickets()

        return {
            totalOrders: orders.length,
            pendingOrders: orders.filter(o => o.status === 'pending').length,
            approvedOrders: orders.filter(o => o.status === 'approved').length,
            progressOrders: orders.filter(o => o.status === 'progress').length,
            completedOrders: orders.filter(o => o.status === 'completed').length,
            rejectedOrders: orders.filter(o => o.status === 'rejected').length,
            totalTickets: tickets.length,
            openTickets: tickets.filter(t => t.status === 'open').length,
            closedTickets: tickets.filter(t => t.status === 'closed').length,
            totalMessages: orders.reduce((sum, o) => sum + (o.messages?.length || 0), 0)
        }
    } catch (error) {
        console.error('Error getting stats:', error)
        return {}
    }
}
