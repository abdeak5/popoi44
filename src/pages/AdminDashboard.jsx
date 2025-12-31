import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

const AdminDashboard = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [orders, setOrders] = useState([])
    const [tickets, setTickets] = useState([])
    const [stats, setStats] = useState({})
    const [activeTab, setActiveTab] = useState('orders')
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [selectedTicket, setSelectedTicket] = useState(null)
    const [newMessage, setNewMessage] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const [filterStatus, setFilterStatus] = useState('all')
    const messagesEndRef = useRef(null)

    const loadData = () => {
        try {
            const allOrders = JSON.parse(localStorage.getItem('eduvia_orders') || '[]')
            setOrders(allOrders)
            if (selectedOrder) {
                const updated = allOrders.find(o => o.id === selectedOrder.id)
                if (updated) setSelectedOrder(updated)
            }
            setStats({
                totalOrders: allOrders.length,
                pendingOrders: allOrders.filter(o => o.status === 'pending').length,
                approvedOrders: allOrders.filter(o => o.status === 'approved').length,
                progressOrders: allOrders.filter(o => o.status === 'progress').length,
                completedOrders: allOrders.filter(o => o.status === 'completed').length,
                rejectedOrders: allOrders.filter(o => o.status === 'rejected').length,
                totalMessages: allOrders.reduce((sum, o) => sum + (o.messages?.length || 0), 0)
            })

            const allTickets = JSON.parse(localStorage.getItem('eduvia_tickets') || '[]')
            setTickets(allTickets)
            if (selectedTicket) {
                const updated = allTickets.find(t => t.id === selectedTicket.id)
                if (updated) setSelectedTicket(updated)
            }
            setStats(prev => ({
                ...prev,
                totalTickets: allTickets.length,
                openTickets: allTickets.filter(t => t.status === 'open').length,
                closedTickets: allTickets.filter(t => t.status === 'closed').length
            }))
        } catch (e) { console.error(e) }
        setIsLoading(false)
    }

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login')
            return
        }
        loadData()
        const interval = setInterval(loadData, 1000)
        return () => clearInterval(interval)
    }, [user, navigate])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [selectedOrder?.messages, selectedTicket?.messages])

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
        if (diff < 3600000) return `منذ ${Math.floor(diff / 60000)} د`
        if (diff < 86400000) return `منذ ${Math.floor(diff / 3600000)} س`

        return date.toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' })
    }

    const formatTime = (dateString) => {
        if (!dateString) return ''
        return new Date(dateString).toLocaleTimeString('ar-EG', {
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const updateStatus = (orderId, newStatus) => {
        const allOrders = JSON.parse(localStorage.getItem('eduvia_orders') || '[]')
        const index = allOrders.findIndex(o => o.id === orderId)
        if (index !== -1) {
            allOrders[index].status = newStatus
            const statusMessages = {
                approved: 'تم قبول طلبك وسنبدأ العمل عليه قريباً',
                progress: 'بدأنا العمل على طلبك',
                completed: 'تم إكمال طلبك بنجاح! شكراً لك',
                rejected: 'للأسف تم رفض طلبك. تواصل معنا للمزيد من التفاصيل'
            }
            if (statusMessages[newStatus]) {
                if (!allOrders[index].messages) allOrders[index].messages = []
                allOrders[index].messages.push({
                    id: Date.now(), sender: 'system', senderName: 'النظام',
                    content: statusMessages[newStatus], isSystem: true,
                    timestamp: new Date().toISOString()
                })
            }
            localStorage.setItem('eduvia_orders', JSON.stringify(allOrders))
            loadData()
        }
    }

    const handleDeleteOrder = (orderId) => {
        if (!confirm('هل أنت متأكد من حذف هذا الطلب؟')) return
        const allOrders = JSON.parse(localStorage.getItem('eduvia_orders') || '[]')
        const filtered = allOrders.filter(o => o.id !== orderId)
        localStorage.setItem('eduvia_orders', JSON.stringify(filtered))
        setSelectedOrder(null)
        loadData()
    }

    const sendMessage = (type = 'order') => {
        if (!newMessage.trim()) return
        if (type === 'order' && selectedOrder) {
            const allOrders = JSON.parse(localStorage.getItem('eduvia_orders') || '[]')
            const index = allOrders.findIndex(o => o.id === selectedOrder.id)
            if (index !== -1) {
                if (!allOrders[index].messages) allOrders[index].messages = []
                allOrders[index].messages.push({
                    id: Date.now(), sender: 'admin', senderName: 'الإدارة',
                    content: newMessage, timestamp: new Date().toISOString()
                })
                localStorage.setItem('eduvia_orders', JSON.stringify(allOrders))
            }
        } else if (type === 'ticket' && selectedTicket) {
            const allTickets = JSON.parse(localStorage.getItem('eduvia_tickets') || '[]')
            const index = allTickets.findIndex(t => t.id === selectedTicket.id)
            if (index !== -1) {
                if (!allTickets[index].messages) allTickets[index].messages = []
                allTickets[index].messages.push({
                    id: Date.now(), sender: 'admin', senderName: 'الإدارة',
                    content: newMessage, timestamp: new Date().toISOString()
                })
                localStorage.setItem('eduvia_tickets', JSON.stringify(allTickets))
            }
        }
        setNewMessage('')
        loadData()
    }

    const handleCloseTicket = (ticketId) => {
        const allTickets = JSON.parse(localStorage.getItem('eduvia_tickets') || '[]')
        const index = allTickets.findIndex(t => t.id === ticketId)
        if (index !== -1) {
            allTickets[index].status = 'closed'
            localStorage.setItem('eduvia_tickets', JSON.stringify(allTickets))
            loadData()
        }
    }

    const filteredOrders = filterStatus === 'all'
        ? orders
        : orders.filter(o => o.status === filterStatus)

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
        <div className="dashboard-page admin-dashboard">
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
                        الطلبات
                        {stats.pendingOrders > 0 && <span className="nav-badge">{stats.pendingOrders}</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'tickets' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('tickets'); setSelectedOrder(null); setSelectedTicket(null); }}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                        </svg>
                        التذاكر
                        {stats.openTickets > 0 && <span className="nav-badge">{stats.openTickets}</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'stats' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('stats'); setSelectedOrder(null); setSelectedTicket(null); }}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="20" x2="18" y2="10" />
                            <line x1="12" y1="20" x2="12" y2="4" />
                            <line x1="6" y1="20" x2="6" y2="14" />
                        </svg>
                        الإحصائيات
                    </button>
                    <Link to="/" className="nav-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                        </svg>
                        الموقع
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <button onClick={logout} className="logout-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        خروج
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="header-content">
                        <h1>🎛️ لوحة الإدارة</h1>
                        <p>إدارة الطلبات والرسائل</p>
                    </div>
                    <div className="admin-badge">
                        <span>👨‍💼</span>
                        {user.name}
                    </div>
                </header>

                <div className="dashboard-content">
                    {/* Orders Tab */}
                    {activeTab === 'orders' && !selectedOrder && (
                        <>
                            <div className="stats-grid">
                                <div className="stat-card clickable" onClick={() => setFilterStatus('all')}>
                                    <div className="stat-icon">📋</div>
                                    <div className="stat-info">
                                        <span className="stat-value">{stats.totalOrders || 0}</span>
                                        <span className="stat-label">الكل</span>
                                    </div>
                                </div>
                                <div className="stat-card clickable" onClick={() => setFilterStatus('pending')}>
                                    <div className="stat-icon">⏳</div>
                                    <div className="stat-info">
                                        <span className="stat-value">{stats.pendingOrders || 0}</span>
                                        <span className="stat-label">انتظار</span>
                                    </div>
                                </div>
                                <div className="stat-card clickable" onClick={() => setFilterStatus('progress')}>
                                    <div className="stat-icon">🔧</div>
                                    <div className="stat-info">
                                        <span className="stat-value">{stats.progressOrders || 0}</span>
                                        <span className="stat-label">تنفيذ</span>
                                    </div>
                                </div>
                                <div className="stat-card clickable" onClick={() => setFilterStatus('completed')}>
                                    <div className="stat-icon">✅</div>
                                    <div className="stat-info">
                                        <span className="stat-value">{stats.completedOrders || 0}</span>
                                        <span className="stat-label">مكتمل</span>
                                    </div>
                                </div>
                            </div>

                            <div className="section-card">
                                <div className="card-header">
                                    <h2>
                                        {filterStatus === 'all' ? '📋 جميع الطلبات' : `📋 ${getStatusLabel(filterStatus).label}`}
                                    </h2>
                                    <div className="header-actions">
                                        {filterStatus !== 'all' && (
                                            <button className="btn btn-ghost btn-sm" onClick={() => setFilterStatus('all')}>
                                                عرض الكل
                                            </button>
                                        )}
                                        <span className="count-badge">{filteredOrders.length}</span>
                                    </div>
                                </div>
                                <div className="card-content">
                                    {filteredOrders.length === 0 ? (
                                        <div className="empty-state">
                                            <div className="empty-icon">📭</div>
                                            <h3>لا توجد طلبات</h3>
                                        </div>
                                    ) : (
                                        <div className="orders-table-wrapper">
                                            <table className="orders-table">
                                                <thead>
                                                    <tr>
                                                        <th>الطلب</th>
                                                        <th>العميل</th>
                                                        <th>الخدمة</th>
                                                        <th>التاريخ</th>
                                                        <th>الحالة</th>
                                                        <th>💬</th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredOrders.map(order => (
                                                        <tr key={order.id}>
                                                            <td><strong>{order.orderId || order.id.slice(0, 8)}</strong></td>
                                                            <td>
                                                                <div className="client-cell">
                                                                    <span className="client-name">{order.name}</span>
                                                                    <span className="client-email">{order.email}</span>
                                                                </div>
                                                            </td>
                                                            <td>{order.service}</td>
                                                            <td>{formatDate(order.createdAt)}</td>
                                                            <td>
                                                                <span className={`badge ${getStatusLabel(order.status).class}`}>
                                                                    {getStatusLabel(order.status).icon} {getStatusLabel(order.status).label}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <span className="msg-count">{order.messages?.length || 0}</span>
                                                            </td>
                                                            <td>
                                                                <div className="action-buttons">
                                                                    <button className="action-btn view" onClick={() => setSelectedOrder(order)}>
                                                                        👁️
                                                                    </button>
                                                                    <button className="action-btn delete" onClick={() => handleDeleteOrder(order.id)}>
                                                                        🗑️
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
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
                                ← العودة
                            </button>

                            <div className="order-detail-grid">
                                <div className="order-info-card">
                                    <div className="card-header">
                                        <h2>#{selectedOrder.orderId || selectedOrder.id.slice(0, 8)}</h2>
                                        <span className={`badge ${getStatusLabel(selectedOrder.status).class}`}>
                                            {getStatusLabel(selectedOrder.status).icon} {getStatusLabel(selectedOrder.status).label}
                                        </span>
                                    </div>
                                    <div className="card-content">
                                        <div className="info-grid">
                                            <div className="info-item">
                                                <span className="label">العميل</span>
                                                <span className="value">{selectedOrder.name}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">البريد</span>
                                                <span className="value">{selectedOrder.email}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">الهاتف</span>
                                                <span className="value">{selectedOrder.phone || '-'}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">الخدمة</span>
                                                <span className="value">{selectedOrder.service}</span>
                                            </div>
                                        </div>
                                        <div className="description-box">
                                            <span className="label">الوصف</span>
                                            <p>{selectedOrder.description}</p>
                                        </div>

                                        <div className="status-update">
                                            <span className="label">تحديث الحالة</span>
                                            <div className="status-buttons">
                                                {['pending', 'approved', 'progress', 'completed', 'rejected'].map(status => (
                                                    <button
                                                        key={status}
                                                        className={`status-btn ${selectedOrder.status === status ? 'active' : ''}`}
                                                        onClick={() => updateStatus(selectedOrder.id, status)}
                                                    >
                                                        {getStatusLabel(status).icon} {getStatusLabel(status).label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <button className="btn btn-danger" style={{ marginTop: '16px', width: '100%' }} onClick={() => handleDeleteOrder(selectedOrder.id)}>
                                            🗑️ حذف الطلب
                                        </button>
                                    </div>
                                </div>

                                <div className="messages-card">
                                    <div className="card-header">
                                        <h2>💬 المحادثة</h2>
                                        <span className="msg-count">{selectedOrder.messages?.length || 0}</span>
                                    </div>
                                    <div className="messages-container">
                                        <div className="messages-list">
                                            {(!selectedOrder.messages || selectedOrder.messages.length === 0) ? (
                                                <div className="no-messages">
                                                    <span>💬</span>
                                                    <p>ابدأ المحادثة مع العميل</p>
                                                </div>
                                            ) : (
                                                selectedOrder.messages.map(msg => (
                                                    <div key={msg.id} className={`message ${msg.sender === 'admin' ? 'sent' : 'received'} ${msg.isSystem ? 'system' : ''}`}>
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
                                                placeholder="اكتب ردك للعميل..."
                                                onKeyPress={(e) => e.key === 'Enter' && sendMessage('order')}
                                            />
                                            <button className="send-btn" onClick={() => sendMessage('order')}>إرسال</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tickets Tab */}
                    {activeTab === 'tickets' && !selectedTicket && (
                        <div className="section-card">
                            <div className="card-header">
                                <h2>🎫 التذاكر</h2>
                                <div className="header-badges">
                                    <span className="badge badge-pending">{stats.openTickets || 0} مفتوحة</span>
                                    <span className="badge badge-completed">{stats.closedTickets || 0} مغلقة</span>
                                </div>
                            </div>
                            <div className="card-content">
                                {tickets.length === 0 ? (
                                    <div className="empty-state">
                                        <div className="empty-icon">🎫</div>
                                        <h3>لا توجد تذاكر</h3>
                                    </div>
                                ) : (
                                    <div className="tickets-list">
                                        {tickets.map(ticket => (
                                            <div key={ticket.id} className="ticket-card" onClick={() => setSelectedTicket(ticket)}>
                                                <div className="ticket-header">
                                                    <span className="ticket-id">#{ticket.ticketId || ticket.id.slice(0, 8)}</span>
                                                    <span className={`badge ${ticket.status === 'open' ? 'badge-pending' : 'badge-completed'}`}>
                                                        {ticket.status === 'open' ? '🟢 مفتوحة' : '✓ مغلقة'}
                                                    </span>
                                                </div>
                                                <h3>{ticket.subject}</h3>
                                                <div className="ticket-client">👤 {ticket.userName} ({ticket.userEmail})</div>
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
                    )}

                    {/* Ticket Detail */}
                    {activeTab === 'tickets' && selectedTicket && (
                        <div className="order-detail">
                            <button className="back-btn" onClick={() => setSelectedTicket(null)}>
                                ← العودة
                            </button>

                            <div className="messages-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                                <div className="card-header">
                                    <div>
                                        <h2>#{selectedTicket.ticketId || selectedTicket.id.slice(0, 8)}</h2>
                                        <p style={{ fontSize: '14px', color: '#6b7280' }}>{selectedTicket.subject}</p>
                                        <small>{selectedTicket.userName} ({selectedTicket.userEmail})</small>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <span className={`badge ${selectedTicket.status === 'open' ? 'badge-pending' : 'badge-completed'}`}>
                                            {selectedTicket.status === 'open' ? '🟢 مفتوحة' : '✓ مغلقة'}
                                        </span>
                                        {selectedTicket.status === 'open' && (
                                            <button className="btn btn-sm btn-danger" onClick={() => handleCloseTicket(selectedTicket.id)}>
                                                إغلاق
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div className="messages-container" style={{ height: '450px' }}>
                                    <div className="messages-list">
                                        {selectedTicket.messages?.map(msg => (
                                            <div key={msg.id} className={`message ${msg.sender === 'admin' ? 'sent' : 'received'}`}>
                                                <div className="message-sender">{msg.senderName}</div>
                                                <div className="message-content">
                                                    <p>{msg.content}</p>
                                                </div>
                                                <span className="message-time">{formatTime(msg.timestamp)}</span>
                                            </div>
                                        ))}
                                        <div ref={messagesEndRef} />
                                    </div>

                                    {selectedTicket.status === 'open' && (
                                        <div className="message-input-area">
                                            <input
                                                type="text"
                                                value={newMessage}
                                                onChange={(e) => setNewMessage(e.target.value)}
                                                placeholder="اكتب ردك..."
                                                onKeyPress={(e) => e.key === 'Enter' && sendMessage('ticket')}
                                            />
                                            <button className="send-btn" onClick={() => sendMessage('ticket')}>إرسال</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Stats Tab */}
                    {activeTab === 'stats' && (
                        <div className="section-card">
                            <div className="card-header">
                                <h2>📊 الإحصائيات</h2>
                            </div>
                            <div className="card-content">
                                <div className="stats-overview">
                                    <div className="stat-big">
                                        <span className="stat-number">{stats.totalOrders || 0}</span>
                                        <span>إجمالي الطلبات</span>
                                    </div>
                                    <div className="stat-breakdown">
                                        <div className="breakdown-item">
                                            <span>⏳ قيد المراجعة</span>
                                            <span>{stats.pendingOrders || 0}</span>
                                        </div>
                                        <div className="breakdown-item">
                                            <span>✓ تم القبول</span>
                                            <span>{stats.approvedOrders || 0}</span>
                                        </div>
                                        <div className="breakdown-item">
                                            <span>🔧 قيد التنفيذ</span>
                                            <span>{stats.progressOrders || 0}</span>
                                        </div>
                                        <div className="breakdown-item">
                                            <span>✅ مكتملة</span>
                                            <span>{stats.completedOrders || 0}</span>
                                        </div>
                                        <div className="breakdown-item">
                                            <span>✗ مرفوضة</span>
                                            <span>{stats.rejectedOrders || 0}</span>
                                        </div>
                                        <div className="breakdown-item" style={{ marginTop: '16px', borderTop: '1px solid #e5e7eb', paddingTop: '16px' }}>
                                            <span>🎫 التذاكر المفتوحة</span>
                                            <span>{stats.openTickets || 0}</span>
                                        </div>
                                        <div className="breakdown-item">
                                            <span>💬 إجمالي الرسائل</span>
                                            <span>{stats.totalMessages || 0}</span>
                                        </div>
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

export default AdminDashboard
