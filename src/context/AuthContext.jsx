import { createContext, useContext, useState, useEffect } from 'react'
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    browserLocalPersistence,
    setPersistence
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase/config'

const AuthContext = createContext()

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // تفعيل حفظ الجلسة
    useEffect(() => {
        setPersistence(auth, browserLocalPersistence)
            .catch((error) => console.log('Persistence error:', error))
    }, [])

    // مراقبة حالة المصادقة
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                try {
                    const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
                    const userData = userDoc.data()

                    setUser({
                        id: firebaseUser.uid,
                        email: firebaseUser.email,
                        name: firebaseUser.displayName || userData?.name || 'مستخدم',
                        role: userData?.role || 'client',
                        createdAt: userData?.createdAt || new Date().toISOString()
                    })
                } catch (error) {
                    console.error('Error fetching user data:', error)
                    setUser({
                        id: firebaseUser.uid,
                        email: firebaseUser.email,
                        name: firebaseUser.displayName || 'مستخدم',
                        role: 'client'
                    })
                }
            } else {
                // تحقق من الجلسة المحفوظة محلياً
                const savedUser = localStorage.getItem('eduvia_user')
                if (savedUser) {
                    try {
                        setUser(JSON.parse(savedUser))
                    } catch {
                        setUser(null)
                    }
                } else {
                    setUser(null)
                }
            }
            setLoading(false)
        })

        return () => unsubscribe()
    }, [])

    // حفظ المستخدم محلياً عند تغييره
    useEffect(() => {
        if (user) {
            localStorage.setItem('eduvia_user', JSON.stringify(user))
        }
    }, [user])

    const login = async (email, password) => {
        try {
            setLoading(true)

            // حساب الإدارة المحلي
            if (email === 'admin@eduvia.pro' && password === 'admin123') {
                const adminUser = {
                    id: 'admin-local',
                    email: 'admin@eduvia.pro',
                    name: 'المدير',
                    role: 'admin'
                }
                setUser(adminUser)
                localStorage.setItem('eduvia_user', JSON.stringify(adminUser))
                setLoading(false)
                return { success: true, user: adminUser }
            }

            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            const firebaseUser = userCredential.user

            let userData = { role: 'client', name: firebaseUser.displayName }
            try {
                const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
                if (userDoc.exists()) {
                    userData = userDoc.data()
                }
            } catch (e) {
                console.log('Could not fetch user data:', e)
            }

            const userObj = {
                id: firebaseUser.uid,
                email: firebaseUser.email,
                name: userData.name || firebaseUser.displayName || 'مستخدم',
                role: userData.role || 'client'
            }

            setUser(userObj)
            localStorage.setItem('eduvia_user', JSON.stringify(userObj))
            setLoading(false)
            return { success: true, user: userObj }
        } catch (error) {
            console.error('Login error:', error)
            setLoading(false)

            let errorMessage = 'حدث خطأ في تسجيل الدخول'
            if (error.code === 'auth/user-not-found') {
                errorMessage = 'البريد الإلكتروني غير مسجل'
            } else if (error.code === 'auth/wrong-password') {
                errorMessage = 'كلمة المرور غير صحيحة'
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'البريد الإلكتروني غير صالح'
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'محاولات كثيرة، حاول لاحقاً'
            } else if (error.code === 'auth/invalid-credential') {
                errorMessage = 'بيانات الدخول غير صحيحة'
            }

            return { success: false, error: errorMessage }
        }
    }

    const register = async (name, email, password) => {
        try {
            setLoading(true)
            const userCredential = await createUserWithEmailAndPassword(auth, email, password)
            const firebaseUser = userCredential.user

            await updateProfile(firebaseUser, { displayName: name })

            try {
                await setDoc(doc(db, 'users', firebaseUser.uid), {
                    name,
                    email,
                    role: 'client',
                    createdAt: new Date().toISOString()
                })
            } catch (e) {
                console.log('Could not save to Firestore, but user created:', e)
            }

            const userObj = {
                id: firebaseUser.uid,
                email: firebaseUser.email,
                name: name,
                role: 'client'
            }

            setUser(userObj)
            localStorage.setItem('eduvia_user', JSON.stringify(userObj))
            setLoading(false)
            return { success: true, user: userObj }
        } catch (error) {
            console.error('Register error:', error)
            setLoading(false)

            let errorMessage = 'حدث خطأ في إنشاء الحساب'
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'البريد الإلكتروني مستخدم بالفعل'
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'كلمة المرور ضعيفة جداً'
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'البريد الإلكتروني غير صالح'
            }

            return { success: false, error: errorMessage }
        }
    }

    const logout = async () => {
        try {
            await signOut(auth)
        } catch (e) {
            console.log('Signout error:', e)
        }
        setUser(null)
        localStorage.removeItem('eduvia_user')
    }

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext
