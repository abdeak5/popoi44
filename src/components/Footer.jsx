import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const services = [
        { name: 'تصميم المواقع', path: '/services' },
        { name: 'تطوير الويب', path: '/services' },
        { name: 'متاجر إلكترونية', path: '/services' },
        { name: 'تطبيقات الويب', path: '/services' },
    ]

    const quickLinks = [
        { name: 'الرئيسية', path: '/' },
        { name: 'أعمالنا', path: '/portfolio' },
        { name: 'من نحن', path: '/about' },
        { name: 'تواصل معنا', path: '/contact' },
    ]

    return (
        <footer className="footer">
            <div className="footer-wave">
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
                </svg>
            </div>

            <div className="footer-content">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <Link to="/" className="footer-logo">
                                <span className="footer-logo-text">إيدوفيا</span>
                            </Link>
                            <p className="footer-description">
                                منصة خدمات ويب متكاملة تجمع بين العرض الاحترافي وإدارة الطلبات بشكل ذكي.
                            </p>
                            <div className="footer-social">
                                <a href="https://wa.me/213783809775" className="social-link" target="_blank" rel="noopener noreferrer">
                                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div className="footer-links">
                            <h4>الخدمات</h4>
                            <ul>
                                {services.map((service) => (
                                    <li key={service.name}>
                                        <Link to={service.path}>{service.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-links">
                            <h4>روابط سريعة</h4>
                            <ul>
                                {quickLinks.map((link) => (
                                    <li key={link.path}>
                                        <Link to={link.path}>{link.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-contact">
                            <h4>تواصل معنا</h4>
                            <div className="contact-info">
                                <div className="contact-item">
                                    <span className="contact-icon">📧</span>
                                    <a href="mailto:meftahiabderrazak1@gmail.com">meftahiabderrazak1@gmail.com</a>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">📱</span>
                                    <a href="tel:+213783809775" dir="ltr">0783-80-97-75</a>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">🌐</span>
                                    <span>eduvia.pro</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>© {currentYear} إيدوفيا - جميع الحقوق محفوظة</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
