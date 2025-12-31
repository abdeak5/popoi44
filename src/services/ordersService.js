// نظام إدارة الطلبات والرسائل المتطور
// Orders & Messaging System

// الحصول على جميع الطلبات
export const getAllOrders = () => {
    try {
        return JSON.parse(localStorage.getItem('eduvia_orders') || '[]')
    } catch {
        return []
    }
}

// الحصول على طلبات المستخدم
export const getUserOrders = (userEmail) => {
    const orders = getAllOrders()
    return orders.filter(o => o.email === userEmail)
}

// الحصول على طلب واحد
export const getOrderById = (orderId) => {
    const orders = getAllOrders()
    return orders.find(o => o.id === orderId)
}

// إنشاء طلب جديد
export const createOrder = (orderData) => {
    const orders = getAllOrders()

    const newOrder = {
        id: 'ORD-' + Date.now().toString(36).toUpperCase(),
        ...orderData,
        status: 'pending',
        messages: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }

    orders.unshift(newOrder) // إضافة في البداية
    localStorage.setItem('eduvia_orders', JSON.stringify(orders))

    // إضافة إشعار جديد
    addNotification({
        type: 'new_order',
        orderId: newOrder.id,
        message: `طلب جديد #${newOrder.id}`,
        forAdmin: true
    })

    return newOrder
}

// تحديث حالة الطلب
export const updateOrderStatus = (orderId, newStatus) => {
    const orders = getAllOrders()
    const index = orders.findIndex(o => o.id === orderId)

    if (index !== -1) {
        const oldStatus = orders[index].status
        orders[index].status = newStatus
        orders[index].updatedAt = new Date().toISOString()
        localStorage.setItem('eduvia_orders', JSON.stringify(orders))

        // إضافة رسالة تلقائية
        if (oldStatus !== newStatus) {
            const statusMessages = {
                approved: 'تم قبول طلبك وسنبدأ العمل عليه قريباً',
                progress: 'بدأنا العمل على طلبك',
                completed: 'تم إكمال طلبك بنجاح! شكراً لك',
                rejected: 'للأسف تم رفض طلبك. تواصل معنا للمزيد من التفاصيل'
            }

            if (statusMessages[newStatus]) {
                addMessage(orderId, {
                    sender: 'system',
                    senderName: 'النظام',
                    content: statusMessages[newStatus],
                    isSystem: true
                })
            }

            // إشعار للعميل
            addNotification({
                type: 'status_update',
                orderId,
                message: `تم تحديث حالة طلبك #${orderId}`,
                forUser: orders[index].email
            })
        }

        return orders[index]
    }
    return null
}

// حذف طلب
export const deleteOrder = (orderId) => {
    const orders = getAllOrders()
    const filtered = orders.filter(o => o.id !== orderId)
    localStorage.setItem('eduvia_orders', JSON.stringify(filtered))
    return true
}

// إضافة رسالة للطلب
export const addMessage = (orderId, messageData) => {
    const orders = getAllOrders()
    const index = orders.findIndex(o => o.id === orderId)

    if (index !== -1) {
        const message = {
            id: Date.now(),
            ...messageData,
            timestamp: new Date().toISOString(),
            read: false
        }

        if (!orders[index].messages) {
            orders[index].messages = []
        }

        orders[index].messages.push(message)
        orders[index].updatedAt = new Date().toISOString()
        localStorage.setItem('eduvia_orders', JSON.stringify(orders))

        // إشعار
        if (messageData.sender === 'admin') {
            addNotification({
                type: 'new_message',
                orderId,
                message: `رسالة جديدة في طلب #${orderId}`,
                forUser: orders[index].email
            })
        } else if (messageData.sender === 'client') {
            addNotification({
                type: 'new_message',
                orderId,
                message: `رسالة جديدة من ${messageData.senderName}`,
                forAdmin: true
            })
        }

        return message
    }
    return null
}

// تحديد الرسائل كمقروءة
export const markMessagesAsRead = (orderId, userType) => {
    const orders = getAllOrders()
    const index = orders.findIndex(o => o.id === orderId)

    if (index !== -1 && orders[index].messages) {
        orders[index].messages = orders[index].messages.map(msg => {
            if (userType === 'admin' && msg.sender === 'client') {
                return { ...msg, read: true }
            }
            if (userType === 'client' && (msg.sender === 'admin' || msg.sender === 'system')) {
                return { ...msg, read: true }
            }
            return msg
        })
        localStorage.setItem('eduvia_orders', JSON.stringify(orders))
    }
}

// عدد الرسائل غير المقروءة
export const getUnreadCount = (orderId, userType) => {
    const order = getOrderById(orderId)
    if (!order?.messages) return 0

    return order.messages.filter(msg => {
        if (!msg.read) {
            if (userType === 'admin' && msg.sender === 'client') return true
            if (userType === 'client' && (msg.sender === 'admin' || msg.sender === 'system')) return true
        }
        return false
    }).length
}

// =====================
// نظام التذاكر
// =====================

export const getAllTickets = () => {
    try {
        return JSON.parse(localStorage.getItem('eduvia_tickets') || '[]')
    } catch {
        return []
    }
}

export const getUserTickets = (userEmail) => {
    const tickets = getAllTickets()
    return tickets.filter(t => t.userEmail === userEmail)
}

export const createTicket = (ticketData) => {
    const tickets = getAllTickets()

    const newTicket = {
        id: 'TKT-' + Date.now().toString(36).toUpperCase(),
        ...ticketData,
        status: 'open',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }

    tickets.unshift(newTicket)
    localStorage.setItem('eduvia_tickets', JSON.stringify(tickets))

    addNotification({
        type: 'new_ticket',
        ticketId: newTicket.id,
        message: `تذكرة جديدة #${newTicket.id}`,
        forAdmin: true
    })

    return newTicket
}

export const addTicketMessage = (ticketId, messageData) => {
    const tickets = getAllTickets()
    const index = tickets.findIndex(t => t.id === ticketId)

    if (index !== -1) {
        const message = {
            id: Date.now(),
            ...messageData,
            timestamp: new Date().toISOString()
        }

        if (!tickets[index].messages) {
            tickets[index].messages = []
        }

        tickets[index].messages.push(message)
        tickets[index].updatedAt = new Date().toISOString()
        localStorage.setItem('eduvia_tickets', JSON.stringify(tickets))

        return message
    }
    return null
}

export const closeTicket = (ticketId) => {
    const tickets = getAllTickets()
    const index = tickets.findIndex(t => t.id === ticketId)

    if (index !== -1) {
        tickets[index].status = 'closed'
        tickets[index].updatedAt = new Date().toISOString()
        localStorage.setItem('eduvia_tickets', JSON.stringify(tickets))
        return tickets[index]
    }
    return null
}

// =====================
// نظام الإشعارات
// =====================

export const getNotifications = (userEmail = null, isAdmin = false) => {
    try {
        const all = JSON.parse(localStorage.getItem('eduvia_notifications') || '[]')

        if (isAdmin) {
            return all.filter(n => n.forAdmin)
        }
        if (userEmail) {
            return all.filter(n => n.forUser === userEmail)
        }
        return all
    } catch {
        return []
    }
}

export const addNotification = (data) => {
    const notifications = JSON.parse(localStorage.getItem('eduvia_notifications') || '[]')

    const notification = {
        id: Date.now(),
        ...data,
        read: false,
        createdAt: new Date().toISOString()
    }

    notifications.unshift(notification)

    // الاحتفاظ بآخر 50 إشعار فقط
    const trimmed = notifications.slice(0, 50)
    localStorage.setItem('eduvia_notifications', JSON.stringify(trimmed))

    return notification
}

export const markNotificationRead = (notificationId) => {
    const notifications = JSON.parse(localStorage.getItem('eduvia_notifications') || '[]')
    const index = notifications.findIndex(n => n.id === notificationId)

    if (index !== -1) {
        notifications[index].read = true
        localStorage.setItem('eduvia_notifications', JSON.stringify(notifications))
    }
}

export const getUnreadNotificationsCount = (userEmail = null, isAdmin = false) => {
    const notifications = getNotifications(userEmail, isAdmin)
    return notifications.filter(n => !n.read).length
}

// =====================
// إحصائيات
// =====================

export const getStats = () => {
    const orders = getAllOrders()
    const tickets = getAllTickets()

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
}
