import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
    updateProfile,
    updateEmail,
    updatePassword,
    deleteUser,
    reauthenticateWithCredential,
    EmailAuthProvider
} from 'firebase/auth'
import { auth } from '../firebase/config'
import './Settings.css'

const Settings = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [activeSection, setActiveSection] = useState('profile')
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })

    // Profile State
    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        phone: user?.phone || ''
    })

    // Password State
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    })

    // Notification Preferences
    const [notifications, setNotifications] = useState({
        email: true,
        orderUpdates: true,
        marketing: false
    })

    const showMessage = (type, text) => {
        setMessage({ type, text })
        setTimeout(() => setMessage({ type: '', text: '' }), 4000)
    }

    // تحديث الملف الشخصي
    const handleUpdateProfile = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            // تحديث في localStorage
            const savedUser = JSON.parse(localStorage.getItem('eduvia_user') || '{}')
            savedUser.name = profileData.name
            savedUser.phone = profileData.phone
            localStorage.setItem('eduvia_user', JSON.stringify(savedUser))

            // محاولة التحديث في Firebase
            if (auth.currentUser) {
                await updateProfile(auth.currentUser, { displayName: profileData.name })
            }

            showMessage('success', 'تم تحديث الملف الشخصي بنجاح')
        } catch (error) {
            console.error(error)
            showMessage('error', 'حدث خطأ في التحديث')
        }

        setIsLoading(false)
    }

    // تغيير كلمة المرور
    const handleChangePassword = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        if (passwordData.newPassword.length < 6) {
            showMessage('error', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل')
            setIsLoading(false)
            return
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            showMessage('error', 'كلمتا المرور غير متطابقتين')
            setIsLoading(false)
            return
        }

        try {
            if (auth.currentUser && auth.currentUser.email) {
                const credential = EmailAuthProvider.credential(
                    auth.currentUser.email,
                    passwordData.currentPassword
                )
                await reauthenticateWithCredential(auth.currentUser, credential)
                await updatePassword(auth.currentUser, passwordData.newPassword)

                setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
                showMessage('success', 'تم تغيير كلمة المرور بنجاح')
            } else {
                showMessage('error', 'يرجى تسجيل الدخول مرة أخرى')
            }
        } catch (error) {
            console.error(error)
            if (error.code === 'auth/wrong-password') {
                showMessage('error', 'كلمة المرور الحالية غير صحيحة')
            } else {
                showMessage('error', 'حدث خطأ في تغيير كلمة المرور')
            }
        }

        setIsLoading(false)
    }

    // حفظ تفضيلات الإشعارات
    const handleSaveNotifications = () => {
        localStorage.setItem('eduvia_notifications', JSON.stringify(notifications))
        showMessage('success', 'تم حفظ تفضيلات الإشعارات')
    }

    // حذف الحساب
    const handleDeleteAccount = async () => {
        const confirmDelete = window.confirm('هل أنت متأكد من حذف حسابك؟ هذا الإجراء لا يمكن التراجع عنه!')
        if (!confirmDelete) return

        const password = window.prompt('أدخل كلمة المرور للتأكيد:')
        if (!password) return

        try {
            if (auth.currentUser && auth.currentUser.email) {
                const credential = EmailAuthProvider.credential(auth.currentUser.email, password)
                await reauthenticateWithCredential(auth.currentUser, credential)
                await deleteUser(auth.currentUser)
            }

            localStorage.removeItem('eduvia_user')
            localStorage.removeItem('eduvia_orders')
            localStorage.removeItem('eduvia_tickets')

            navigate('/')
        } catch (error) {
            console.error(error)
            showMessage('error', 'فشل حذف الحساب. تأكد من كلمة المرور')
        }
    }

    if (!user) {
        navigate('/login')
        return null
    }

    return (
        <div className="settings-page">
            <div className="settings-container">
                {/* Header */}
                <div className="settings-header">
                    <Link to="/dashboard" className="back-link">← العودة للوحة التحكم</Link>
                    <h1>⚙️ الإعدادات</h1>
                    <p>إدارة حسابك وتفضيلاتك</p>
                </div>

                {/* Message */}
                {message.text && (
                    <div className={`settings-message ${message.type}`}>
                        {message.type === 'success' ? '✓' : '✗'} {message.text}
                    </div>
                )}

                <div className="settings-layout">
                    {/* Sidebar */}
                    <aside className="settings-sidebar">
                        <nav className="settings-nav">
                            <button
                                className={activeSection === 'profile' ? 'active' : ''}
                                onClick={() => setActiveSection('profile')}
                            >
                                👤 الملف الشخصي
                            </button>
                            <button
                                className={activeSection === 'password' ? 'active' : ''}
                                onClick={() => setActiveSection('password')}
                            >
                                🔒 كلمة المرور
                            </button>
                            <button
                                className={activeSection === 'notifications' ? 'active' : ''}
                                onClick={() => setActiveSection('notifications')}
                            >
                                🔔 الإشعارات
                            </button>
                            <button
                                className={activeSection === 'danger' ? 'active danger' : ''}
                                onClick={() => setActiveSection('danger')}
                            >
                                ⚠️ منطقة الخطر
                            </button>
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <main className="settings-main">
                        {/* Profile Section */}
                        {activeSection === 'profile' && (
                            <section className="settings-section">
                                <h2>👤 الملف الشخصي</h2>
                                <p>تحديث معلوماتك الشخصية</p>

                                <form onSubmit={handleUpdateProfile} className="settings-form">
                                    <div className="profile-avatar-section">
                                        <div className="avatar-large">
                                            {user.name?.charAt(0) || '👤'}
                                        </div>
                                        <div className="avatar-info">
                                            <h3>{user.name}</h3>
                                            <p>{user.email}</p>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>الاسم الكامل</label>
                                        <input
                                            type="text"
                                            value={profileData.name}
                                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                            className="form-input"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>البريد الإلكتروني</label>
                                        <input
                                            type="email"
                                            value={user.email}
                                            className="form-input"
                                            disabled
                                        />
                                        <small>لا يمكن تغيير البريد الإلكتروني</small>
                                    </div>

                                    <div className="form-group">
                                        <label>رقم الهاتف</label>
                                        <input
                                            type="tel"
                                            value={profileData.phone}
                                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                            className="form-input"
                                            placeholder="0783-80-97-75"
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary" disabled={isLoading}>
                                        {isLoading ? 'جاري الحفظ...' : '💾 حفظ التغييرات'}
                                    </button>
                                </form>
                            </section>
                        )}

                        {/* Password Section */}
                        {activeSection === 'password' && (
                            <section className="settings-section">
                                <h2>🔒 تغيير كلمة المرور</h2>
                                <p>تأكد من استخدام كلمة مرور قوية</p>

                                <form onSubmit={handleChangePassword} className="settings-form">
                                    <div className="form-group">
                                        <label>كلمة المرور الحالية</label>
                                        <input
                                            type="password"
                                            value={passwordData.currentPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                            className="form-input"
                                            placeholder="••••••••"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>كلمة المرور الجديدة</label>
                                        <input
                                            type="password"
                                            value={passwordData.newPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                            className="form-input"
                                            placeholder="••••••••"
                                        />
                                        <small>يجب أن تكون 6 أحرف على الأقل</small>
                                    </div>

                                    <div className="form-group">
                                        <label>تأكيد كلمة المرور</label>
                                        <input
                                            type="password"
                                            value={passwordData.confirmPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                            className="form-input"
                                            placeholder="••••••••"
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary" disabled={isLoading}>
                                        {isLoading ? 'جاري التغيير...' : '🔐 تغيير كلمة المرور'}
                                    </button>
                                </form>

                                <div className="forgot-password-link">
                                    <Link to="/forgot-password">نسيت كلمة المرور؟</Link>
                                </div>
                            </section>
                        )}

                        {/* Notifications Section */}
                        {activeSection === 'notifications' && (
                            <section className="settings-section">
                                <h2>🔔 تفضيلات الإشعارات</h2>
                                <p>تحكم في الإشعارات التي تتلقاها</p>

                                <div className="settings-form">
                                    <div className="toggle-group">
                                        <div className="toggle-info">
                                            <h4>إشعارات البريد الإلكتروني</h4>
                                            <p>تلقي إشعارات عبر البريد</p>
                                        </div>
                                        <label className="toggle">
                                            <input
                                                type="checkbox"
                                                checked={notifications.email}
                                                onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                                            />
                                            <span className="toggle-slider"></span>
                                        </label>
                                    </div>

                                    <div className="toggle-group">
                                        <div className="toggle-info">
                                            <h4>تحديثات الطلبات</h4>
                                            <p>إشعارات عند تغيير حالة طلباتك</p>
                                        </div>
                                        <label className="toggle">
                                            <input
                                                type="checkbox"
                                                checked={notifications.orderUpdates}
                                                onChange={(e) => setNotifications({ ...notifications, orderUpdates: e.target.checked })}
                                            />
                                            <span className="toggle-slider"></span>
                                        </label>
                                    </div>

                                    <div className="toggle-group">
                                        <div className="toggle-info">
                                            <h4>العروض والتسويق</h4>
                                            <p>تلقي عروض وأخبار جديدة</p>
                                        </div>
                                        <label className="toggle">
                                            <input
                                                type="checkbox"
                                                checked={notifications.marketing}
                                                onChange={(e) => setNotifications({ ...notifications, marketing: e.target.checked })}
                                            />
                                            <span className="toggle-slider"></span>
                                        </label>
                                    </div>

                                    <button onClick={handleSaveNotifications} className="btn btn-primary">
                                        💾 حفظ التفضيلات
                                    </button>
                                </div>
                            </section>
                        )}

                        {/* Danger Zone */}
                        {activeSection === 'danger' && (
                            <section className="settings-section danger-zone">
                                <h2>⚠️ منطقة الخطر</h2>
                                <p>إجراءات لا يمكن التراجع عنها</p>

                                <div className="danger-card">
                                    <div className="danger-info">
                                        <h4>🗑️ حذف الحساب</h4>
                                        <p>سيتم حذف جميع بياناتك وطلباتك نهائياً. هذا الإجراء لا يمكن التراجع عنه.</p>
                                    </div>
                                    <button onClick={handleDeleteAccount} className="btn btn-danger">
                                        حذف الحساب
                                    </button>
                                </div>

                                <div className="danger-card">
                                    <div className="danger-info">
                                        <h4>🚪 تسجيل الخروج</h4>
                                        <p>تسجيل الخروج من جميع الأجهزة</p>
                                    </div>
                                    <button onClick={logout} className="btn btn-secondary">
                                        تسجيل الخروج
                                    </button>
                                </div>
                            </section>
                        )}
                    </main>
                </div>
            </div>
        </div>
    )
}

export default Settings
