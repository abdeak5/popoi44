import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

const ClientDashboard = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [orders, setOrders] = useState([])
    const [tickets, setTickets] = useState([])
    const [activeTab, setActiveTab] = useState('orders')
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [selectedTicket, setSelectedTicket] = useState(null)
    const [newMessage, setNewMessage] = useState('')
    const [showNewTicket, setShowNewTicket] = useState(false)
    const [newTicket, setNewTicket] = useState({ subject: '', message: '' })
    const [isLoading, setIsLoading] = useState(true)
    const messagesEndRef = useRef(null)

    // تحميل البيانات من localStorage
    const loadData = () => {
        if (!user?.email) return
        try {
            const allOrders = JSON.parse(localStorage.getItem('eduvia_orders') || '[]')
            const userOrders = allOrders.filter(o => o.email === user.email)
            setOrders(userOrders)

            const allTickets = JSON.parse(localStorage.getItem('eduvia_tickets') || '[]')
            const userTickets = allTickets.filter(t => t.userEmail === user.email)
            setTickets(userTickets)

            if (selectedOrder) {
                const updated = allOrders.find(o => o.id === selectedOrder.id)
                if (updated) setSelectedOrder(updated)
            }
        } catch (e) { console.error(e) }
        setIsLoading(false)
    }

    useEffect(() => {
        if (!user) {
            navigate('/login')
            return
        }
        loadData()
        const interval = setInterval(loadData, 1000)
        return () => clearInterval(interval)
    }, [user, navigate])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [selectedOrder?.messages])

    const getStatusLabel = (status) => {
        const statusMap = {
            pending: { label: 'قيد المراجعة', class: 'badge-pending', icon: '⏳' },
            approved: { label: 'تم القبول', class: 'badge-approved', icon: '✓' },
            progress: { label: 'قيد التنفيذ', class: 'badge-progress', icon: '🔧' },
            completed: { label: 'مكتمل', class: 'badge-completed', icon: '✅' },
            rejected: { label: 'مرفوض', class: 'badge-rejected', icon: '✗' }
        }
        return statusMap[status] || statusMap.pending
    }

    const formatDate = (dateString) => {
        if (!dateString) return ''
        const date = new Date(dateString)
        const now = new Date()
        const diff = now - date

        if (diff < 60000) return 'الآن'
        if (diff < 3600000) return `منذ ${Math.floor(diff / 60000)} دقيقة`
        if (diff < 86400000) return `منذ ${Math.floor(diff / 3600000)} ساعة`

        return date.toLocaleDateString('ar-EG', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    const formatTime = (dateString) => {
        if (!dateString) return ''
        return new Date(dateString).toLocaleTimeString('ar-EG', {
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const sendMessage = () => {
        if (!newMessage.trim() || !selectedOrder) return
        const allOrders = JSON.parse(localStorage.getItem('eduvia_orders') || '[]')
        const index = allOrders.findIndex(o => o.id === selectedOrder.id)
        if (index !== -1) {
            const message = {
                id: Date.now(),
                sender: 'client',
                senderName: user.name,
                content: newMessage,
                timestamp: new Date().toISOString()
            }
            if (!allOrders[index].messages) allOrders[index].messages = []
            allOrders[index].messages.push(message)
            localStorage.setItem('eduvia_orders', JSON.stringify(allOrders))
        }
        setNewMessage('')
        loadData()
    }

    const createTicket = () => {
        if (!newTicket.subject.trim() || !newTicket.message.trim()) return
        const ticket = {
            id: 'TKT-' + Date.now().toString(36).toUpperCase(),
            ticketId: 'TKT-' + Date.now().toString(36).toUpperCase(),
            userId: user.id,
            userEmail: user.email,
            userName: user.name,
            subject: newTicket.subject,
            status: 'open',
            createdAt: new Date().toISOString(),
            messages: [{
                id: Date.now(),
                sender: 'client',
                senderName: user.name,
                content: newTicket.message,
                timestamp: new Date().toISOString()
            }]
        }
        const allTickets = JSON.parse(localStorage.getItem('eduvia_tickets') || '[]')
        allTickets.unshift(ticket)
        localStorage.setItem('eduvia_tickets', JSON.stringify(allTickets))
        setShowNewTicket(false)
        setNewTicket({ subject: '', message: '' })
        loadData()
    }

    if (!user) return null

    if (isLoading) {
        return (
            <div className="dashboard-page">
                <div className="dashboard-loading">
                    <div className="loading-spinner"></div>
                    <p>جاري التحميل...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="dashboard-page">
            {/* Sidebar */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <Link to="/" className="sidebar-logo">
                        <span className="sidebar-logo-text">إيدوفيا</span>
                    </Link>
                </div>

                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('orders'); setSelectedOrder(null); setSelectedTicket(null); }}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                        </svg>
                        طلباتي
                        {orders.length > 0 && <span className="nav-badge">{orders.length}</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'tickets' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('tickets'); setSelectedOrder(null); setSelectedTicket(null); }}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
                        </svg>
                        تذاكر الدعم
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('profile'); setSelectedOrder(null); setSelectedTicket(null); }}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                        الملف الشخصي
                    </button>
                    <Link to="/contact" className="nav-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        طلب جديد
                    </Link>
                    <Link to="/settings" className="nav-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
                        </svg>
                        الإعدادات
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <button onClick={logout} className="logout-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        تسجيل الخروج
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="header-content">
                        <h1>مرحباً، {user.name}! 👋</h1>
                        <p>مساحتك الخاصة لإدارة طلباتك</p>
                    </div>
                    <Link to="/contact" className="btn btn-primary">
                        + طلب جديد
                    </Link>
                </header>

                <div className="dashboard-content">
                    {/* Orders Tab */}
                    {activeTab === 'orders' && !selectedOrder && (
                        <>
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className="stat-icon">📋</div>
                                    <div className="stat-info">
                                        <span className="stat-value">{orders.length}</span>
                                        <span className="stat-label">إجمالي الطلبات</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon">⏳</div>
                                    <div className="stat-info">
                                        <span className="stat-value">{orders.filter(o => o.status === 'pending').length}</span>
                                        <span className="stat-label">قيد المراجعة</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon">🔧</div>
                                    <div className="stat-info">
                                        <span className="stat-value">{orders.filter(o => o.status === 'progress').length}</span>
                                        <span className="stat-label">قيد التنفيذ</span>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon">✅</div>
                                    <div className="stat-info">
                                        <span className="stat-value">{orders.filter(o => o.status === 'completed').length}</span>
                                        <span className="stat-label">مكتملة</span>
                                    </div>
                                </div>
                            </div>

                            <div className="section-card">
                                <div className="card-header">
                                    <h2>طلباتي</h2>
                                    <Link to="/contact" className="btn btn-primary btn-sm">+ طلب جديد</Link>
                                </div>
                                <div className="card-content">
                                    {orders.length === 0 ? (
                                        <div className="empty-state">
                                            <div className="empty-icon">📭</div>
                                            <h3>لا توجد طلبات بعد</h3>
                                            <p>ابدأ بطلب خدمتك الأولى</p>
                                            <Link to="/contact" className="btn btn-primary">طلب خدمة</Link>
                                        </div>
                                    ) : (
                                        <div className="orders-list">
                                            {orders.map(order => (
                                                <div key={order.id} className="order-card" onClick={() => setSelectedOrder(order)}>
                                                    <div className="order-header">
                                                        <span className="order-id">#{order.orderId || order.id}</span>
                                                        <span className={`badge ${getStatusLabel(order.status).class}`}>
                                                            {getStatusLabel(order.status).icon} {getStatusLabel(order.status).label}
                                                        </span>
                                                    </div>
                                                    <div className="order-body">
                                                        <h3>{order.service}</h3>
                                                        <p className="order-desc">{order.description?.substring(0, 100)}...</p>
                                                    </div>
                                                    <div className="order-footer">
                                                        <span className="order-date">{formatDate(order.createdAt)}</span>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                            {order.messages?.length > 0 && (
                                                                <span className="msg-count">💬 {order.messages.length}</span>
                                                            )}
                                                            <span className="view-btn">عرض ←</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}

                    {/* Order Detail */}
                    {activeTab === 'orders' && selectedOrder && (
                        <div className="order-detail">
                            <button className="back-btn" onClick={() => setSelectedOrder(null)}>
                                ← العودة للطلبات
                            </button>

                            <div className="order-detail-grid">
                                <div className="order-info-card">
                                    <div className="card-header">
                                        <h2>طلب #{selectedOrder.orderId || selectedOrder.id}</h2>
                                        <span className={`badge ${getStatusLabel(selectedOrder.status).class}`}>
                                            {getStatusLabel(selectedOrder.status).icon} {getStatusLabel(selectedOrder.status).label}
                                        </span>
                                    </div>
                                    <div className="card-content">
                                        <div className="info-grid">
                                            <div className="info-item">
                                                <span className="label">الخدمة</span>
                                                <span className="value">{selectedOrder.service}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">التاريخ</span>
                                                <span className="value">{formatDate(selectedOrder.createdAt)}</span>
                                            </div>
                                        </div>
                                        <div className="description-box">
                                            <span className="label">وصف المشروع</span>
                                            <p>{selectedOrder.description}</p>
                                        </div>

                                        {/* شريط الحالة */}
                                        <div className="status-timeline">
                                            <div className={`timeline-step ${['pending', 'approved', 'progress', 'completed'].includes(selectedOrder.status) ? 'active' : ''}`}>
                                                <div className="step-dot">1</div>
                                                <span>استلام</span>
                                            </div>
                                            <div className={`timeline-step ${['approved', 'progress', 'completed'].includes(selectedOrder.status) ? 'active' : ''}`}>
                                                <div className="step-dot">2</div>
                                                <span>قبول</span>
                                            </div>
                                            <div className={`timeline-step ${['progress', 'completed'].includes(selectedOrder.status) ? 'active' : ''}`}>
                                                <div className="step-dot">3</div>
                                                <span>تنفيذ</span>
                                            </div>
                                            <div className={`timeline-step ${selectedOrder.status === 'completed' ? 'active' : ''}`}>
                                                <div className="step-dot">4</div>
                                                <span>مكتمل</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="messages-card">
                                    <div className="card-header">
                                        <h2>💬 المحادثة</h2>
                                        <span className="msg-count">{selectedOrder.messages?.length || 0} رسالة</span>
                                    </div>
                                    <div className="messages-container">
                                        <div className="messages-list">
                                            {(!selectedOrder.messages || selectedOrder.messages.length === 0) ? (
                                                <div className="no-messages">
                                                    <span>💬</span>
                                                    <p>لا توجد رسائل حتى الآن</p>
                                                </div>
                                            ) : (
                                                selectedOrder.messages.map(msg => (
                                                    <div key={msg.id} className={`message ${msg.sender === 'client' ? 'sent' : 'received'} ${msg.isSystem ? 'system' : ''}`}>
                                                        <div className="message-sender">
                                                            {msg.isSystem ? '🤖 ' : ''}{msg.senderName}
                                                        </div>
                                                        <div className="message-content">
                                                            <p>{msg.content}</p>
                                                        </div>
                                                        <span className="message-time">{formatTime(msg.timestamp)}</span>
                                                    </div>
                                                ))
                                            )}
                                            <div ref={messagesEndRef} />
                                        </div>

                                        <div className="message-input-area">
                                            <input
                                                type="text"
                                                value={newMessage}
                                                onChange={(e) => setNewMessage(e.target.value)}
                                                placeholder="اكتب رسالتك..."
                                                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                            />
                                            <button className="send-btn" onClick={sendMessage}>إرسال</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tickets Tab */}
                    {activeTab === 'tickets' && (
                        <>
                            <div className="section-card">
                                <div className="card-header">
                                    <h2>🎫 تذاكر الدعم</h2>
                                    <button className="btn btn-primary" onClick={() => setShowNewTicket(true)}>
                                        + تذكرة جديدة
                                    </button>
                                </div>
                                <div className="card-content">
                                    {tickets.length === 0 ? (
                                        <div className="empty-state">
                                            <div className="empty-icon">🎫</div>
                                            <h3>لا توجد تذاكر</h3>
                                            <p>أنشئ تذكرة للتواصل مع الدعم</p>
                                        </div>
                                    ) : (
                                        <div className="tickets-list">
                                            {tickets.map(ticket => (
                                                <div key={ticket.id} className="ticket-card">
                                                    <div className="ticket-header">
                                                        <span className="ticket-id">#{ticket.ticketId || ticket.id}</span>
                                                        <span className={`badge ${ticket.status === 'open' ? 'badge-pending' : 'badge-completed'}`}>
                                                            {ticket.status === 'open' ? '🟢 مفتوحة' : '✓ مغلقة'}
                                                        </span>
                                                    </div>
                                                    <h3>{ticket.subject}</h3>
                                                    <div className="ticket-footer">
                                                        <span>{formatDate(ticket.createdAt)}</span>
                                                        <span>💬 {ticket.messages?.length || 0}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {showNewTicket && (
                                <div className="modal-overlay" onClick={() => setShowNewTicket(false)}>
                                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                                        <div className="modal-header">
                                            <h2>🎫 تذكرة جديدة</h2>
                                            <button className="modal-close" onClick={() => setShowNewTicket(false)}>×</button>
                                        </div>
                                        <div className="modal-body">
                                            <div className="form-group">
                                                <label className="form-label">الموضوع</label>
                                                <input
                                                    type="text"
                                                    className="form-input"
                                                    value={newTicket.subject}
                                                    onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                                                    placeholder="عنوان التذكرة"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">الرسالة</label>
                                                <textarea
                                                    className="form-input"
                                                    value={newTicket.message}
                                                    onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
                                                    placeholder="اشرح استفسارك..."
                                                    rows="5"
                                                />
                                            </div>
                                            <button className="btn btn-primary btn-lg" onClick={createTicket} style={{ width: '100%' }}>
                                                إرسال التذكرة
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="section-card">
                            <div className="card-header">
                                <h2>👤 الملف الشخصي</h2>
                            </div>
                            <div className="card-content">
                                <div className="profile-info">
                                    <div className="profile-avatar">
                                        {user.name?.charAt(0) || '👤'}
                                    </div>
                                    <div className="profile-details">
                                        <h3>{user.name}</h3>
                                        <p>{user.email}</p>
                                        <span className="badge badge-approved">عميل</span>
                                    </div>
                                </div>
                                <div className="profile-stats">
                                    <div className="profile-stat">
                                        <span className="stat-number">{orders.length}</span>
                                        <span>طلب</span>
                                    </div>
                                    <div className="profile-stat">
                                        <span className="stat-number">{tickets.length}</span>
                                        <span>تذكرة</span>
                                    </div>
                                    <div className="profile-stat">
                                        <span className="stat-number">{orders.reduce((sum, o) => sum + (o.messages?.length || 0), 0)}</span>
                                        <span>رسالة</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

export default ClientDashboard
