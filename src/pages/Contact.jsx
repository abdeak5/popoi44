import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Contact.css'

const Contact = () => {
    const navigate = useNavigate()
    const { user } = useAuth()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [orderId, setOrderId] = useState('')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        description: ''
    })

    // تحديث البيانات عند تغير المستخدم
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name || '',
                email: user.email || ''
            }))
        }
    }, [user])

    const services = [
        'تصميم موقع',
        'تطوير ويب',
        'متجر إلكتروني',
        'تطبيق ويب',
        'تحسين SEO',
        'صيانة ودعم',
        'أخرى'
    ]

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!user) {
            navigate('/login?redirect=/contact')
            return
        }

        setIsSubmitting(true)

        try {
            const newOrderId = 'ORD-' + Date.now().toString(36).toUpperCase()

            // حفظ في localStorage أولاً (يعمل دائماً)
            const order = {
                id: newOrderId,
                orderId: newOrderId,
                userId: user.id,
                ...formData,
                status: 'pending',
                messages: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }

            const orders = JSON.parse(localStorage.getItem('eduvia_orders') || '[]')
            orders.unshift(order)
            localStorage.setItem('eduvia_orders', JSON.stringify(orders))

            // محاولة الحفظ في Firebase أيضاً
            try {
                const { addDoc, collection } = await import('firebase/firestore')
                const { db } = await import('../firebase/config')
                await addDoc(collection(db, 'orders'), order)
            } catch (firebaseError) {
                console.log('Firebase save skipped:', firebaseError.message)
            }

            setOrderId(newOrderId)
            setSubmitted(true)
        } catch (error) {
            console.error('Submit error:', error)
            alert('حدث خطأ، حاول مرة أخرى')
        }

        setIsSubmitting(false)
    }

    // إذا لم يكن مسجل الدخول
    if (!user) {
        return (
            <div className="contact-page">
                <section className="contact-login-required">
                    <div className="container">
                        <div className="login-card">
                            <div className="login-icon">🔐</div>
                            <h1>يجب تسجيل الدخول أولاً</h1>
                            <p>لطلب خدمة، يرجى تسجيل الدخول أو إنشاء حساب جديد</p>
                            <div className="login-actions">
                                <Link to="/login?redirect=/contact" className="btn btn-primary btn-lg">
                                    تسجيل الدخول
                                </Link>
                                <Link to="/register?redirect=/contact" className="btn btn-secondary btn-lg">
                                    إنشاء حساب
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }

    if (submitted) {
        return (
            <div className="contact-page">
                <section className="contact-success">
                    <div className="container">
                        <div className="success-card">
                            <div className="success-icon">✅</div>
                            <h1>تم إرسال طلبك بنجاح!</h1>
                            <p className="order-number">رقم الطلب: <strong>{orderId}</strong></p>
                            <p>سنقوم بمراجعة طلبك والرد عليك قريباً</p>
                            <div className="success-actions">
                                <button onClick={() => navigate('/dashboard')} className="btn btn-primary btn-lg">
                                    📋 متابعة الطلب
                                </button>
                                <button onClick={() => navigate('/')} className="btn btn-secondary btn-lg">
                                    🏠 العودة للرئيسية
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }

    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="container">
                    <h1>🚀 ابدأ مشروعك</h1>
                    <p>أخبرنا عن مشروعك وسنتواصل معك في أقرب وقت</p>
                </div>
            </section>

            <section className="section contact-content">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-form-wrapper">
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label className="form-label">الاسم الكامل *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="اكتب اسمك"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">البريد الإلكتروني *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="example@email.com"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">رقم الهاتف</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="0783-80-97-75"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">نوع الخدمة *</label>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="form-input form-select"
                                        required
                                    >
                                        <option value="">اختر الخدمة</option>
                                        {services.map((service, i) => (
                                            <option key={i} value={service}>{service}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">وصف المشروع *</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="اشرح لنا فكرة مشروعك بالتفصيل..."
                                        rows="5"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg submit-btn"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>جاري الإرسال...</>
                                    ) : (
                                        <>🚀 إرسال الطلب</>
                                    )}
                                </button>
                            </form>
                        </div>

                        <div className="contact-info-wrapper">
                            <div className="contact-info-card">
                                <h3>📞 معلومات التواصل</h3>
                                <div className="info-items">
                                    <div className="info-item">
                                        <div className="info-icon">📧</div>
                                        <div className="info-content">
                                            <span className="info-label">البريد الإلكتروني</span>
                                            <a href="mailto:meftahiabderrazak1@gmail.com">meftahiabderrazak1@gmail.com</a>
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <div className="info-icon">📱</div>
                                        <div className="info-content">
                                            <span className="info-label">الهاتف</span>
                                            <a href="tel:+213783809775" dir="ltr">0783-80-97-75</a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <a href="https://wa.me/213783809775" target="_blank" rel="noopener noreferrer" className="whatsapp-card">
                                <div className="whatsapp-icon">💬</div>
                                <div className="whatsapp-info">
                                    <h4>واتساب</h4>
                                    <p>تواصل مباشر وسريع</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
