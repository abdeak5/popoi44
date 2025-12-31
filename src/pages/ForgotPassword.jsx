import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../firebase/config'
import './Auth.css'

const ForgotPassword = () => {
    const navigate = useNavigate()
    const { user } = useAuth()
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        if (user) navigate('/dashboard')
    }, [user, navigate])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        if (!email) {
            setError('يرجى إدخال البريد الإلكتروني')
            setIsLoading(false)
            return
        }

        try {
            await sendPasswordResetEmail(auth, email)
            setSuccess(true)
        } catch (error) {
            console.error('Reset error:', error)
            if (error.code === 'auth/user-not-found') {
                setError('البريد الإلكتروني غير مسجل')
            } else if (error.code === 'auth/invalid-email') {
                setError('البريد الإلكتروني غير صالح')
            } else {
                setError('حدث خطأ، حاول مرة أخرى')
            }
        }

        setIsLoading(false)
    }

    if (success) {
        return (
            <div className="auth-page">
                <div className="auth-container">
                    <div className="auth-card">
                        <div className="auth-header">
                            <div className="success-icon">✉️</div>
                            <h1>تم الإرسال!</h1>
                            <p>تحقق من بريدك الإلكتروني لإعادة تعيين كلمة المرور</p>
                        </div>
                        <Link to="/login" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '24px' }}>
                            العودة لتسجيل الدخول
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <Link to="/" className="auth-logo">إيدوفيا</Link>
                        <h1>نسيت كلمة المرور؟</h1>
                        <p>أدخل بريدك الإلكتروني لإعادة تعيين كلمة المرور</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        {error && <div className="auth-error">{error}</div>}

                        <div className="form-group">
                            <label className="form-label">البريد الإلكتروني</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-input"
                                placeholder="example@email.com"
                                dir="ltr"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={isLoading}>
                            {isLoading ? 'جاري الإرسال...' : 'إرسال رابط الاستعادة'}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>تذكرت كلمة المرور؟ <Link to="/login">تسجيل الدخول</Link></p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword
