import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

const Register = () => {
    const navigate = useNavigate()
    const { register } = useAuth()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        if (!formData.name || !formData.email || !formData.password) {
            setError('يرجى ملء جميع الحقول')
            setIsLoading(false)
            return
        }

        if (formData.password.length < 6) {
            setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل')
            setIsLoading(false)
            return
        }

        if (formData.password !== formData.confirmPassword) {
            setError('كلمتا المرور غير متطابقتين')
            setIsLoading(false)
            return
        }

        const result = await register(formData.name, formData.email, formData.password)

        if (result.success) {
            const params = new URLSearchParams(window.location.search)
            const redirect = params.get('redirect') || '/dashboard'
            navigate(redirect)
        } else {
            setError(result.error)
        }

        setIsLoading(false)
    }

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <h1>إنشاء حساب جديد</h1>
                        <p>انضم إلينا وابدأ رحلتك الرقمية</p>
                    </div>

                    {error && (
                        <div className="auth-error">
                            <span>⚠️</span>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label className="form-label">الاسم الكامل</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="اكتب اسمك"
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">البريد الإلكتروني</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="example@email.com"
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">كلمة المرور</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="6 أحرف على الأقل"
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">تأكيد كلمة المرور</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="أعد كتابة كلمة المرور"
                                disabled={isLoading}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg auth-submit"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <span className="spinner-small"></span>
                                    جاري الإنشاء...
                                </>
                            ) : (
                                'إنشاء الحساب'
                            )}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>
                            لديك حساب بالفعل؟{' '}
                            <Link to="/login">تسجيل الدخول</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register
