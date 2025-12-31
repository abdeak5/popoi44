import { Link } from 'react-router-dom'
import './Services.css'

const Services = () => {
    const services = [
        {
            id: 'design',
            icon: '🎨',
            title: 'تصميم المواقع',
            description: 'نصمم مواقع عصرية واحترافية تعكس هوية علامتك التجارية وتجذب عملاءك المستهدفين.',
            features: [
                'تصميم UI/UX احترافي',
                'تصاميم متجاوبة مع جميع الأجهزة',
                'هوية بصرية متناسقة',
                'نماذج أولية تفاعلية',
                'ملفات المصادر القابلة للتعديل'
            ],
            deliverables: ['ملفات Figma/Adobe XD', 'دليل الألوان والخطوط', 'أيقونات وصور محسنة'],
            timeline: '5-10 أيام',
            color: '#6366f1'
        },
        {
            id: 'development',
            icon: '💻',
            title: 'تطوير الويب',
            description: 'نطور مواقع ويب سريعة وآمنة باستخدام أحدث التقنيات والممارسات المعتمدة.',
            features: [
                'تطوير Full-Stack',
                'React / Next.js / Vue',
                'قواعد بيانات آمنة',
                'APIs متقدمة',
                'استضافة سحابية'
            ],
            deliverables: ['كود المصدر الكامل', 'توثيق تقني', 'تدريب على الإدارة'],
            timeline: '10-30 يوم',
            color: '#8b5cf6'
        },
        {
            id: 'ecommerce',
            icon: '🛒',
            title: 'متاجر إلكترونية',
            description: 'نبني متاجر إلكترونية متكاملة مع أنظمة دفع آمنة وإدارة مخزون ذكية.',
            features: [
                'نظام سلة تسوق متقدم',
                'بوابات دفع متعددة',
                'إدارة المخزون',
                'تتبع الطلبات',
                'تقارير المبيعات'
            ],
            deliverables: ['متجر جاهز للإطلاق', 'لوحة تحكم كاملة', 'تكامل مع الشحن'],
            timeline: '15-45 يوم',
            color: '#06b6d4'
        },
        {
            id: 'performance',
            icon: '🚀',
            title: 'تحسين الأداء',
            description: 'نحسن سرعة وأداء موقعك لتقديم تجربة مستخدم استثنائية.',
            features: [
                'تحليل الأداء الشامل',
                'ضغط الملفات والصور',
                'تحسين قاعدة البيانات',
                'التخزين المؤقت',
                'CDN عالمي'
            ],
            deliverables: ['تقرير الأداء', 'تحسينات مطبقة', 'مراقبة مستمرة'],
            timeline: '3-7 أيام',
            color: '#10b981'
        },
        {
            id: 'seo',
            icon: '🔍',
            title: 'تحسين محركات البحث',
            description: 'نحسن ظهور موقعك في نتائج البحث لجلب زيارات عضوية مستهدفة.',
            features: [
                'تحليل الكلمات المفتاحية',
                'تحسين المحتوى',
                'بناء الروابط',
                'SEO التقني',
                'تقارير شهرية'
            ],
            deliverables: ['استراتيجية SEO', 'تقارير الترتيب', 'تحسينات مستمرة'],
            timeline: 'عقد شهري',
            color: '#f59e0b'
        },
        {
            id: 'support',
            icon: '🔧',
            title: 'الصيانة والدعم',
            description: 'نقدم دعماً فنياً مستمراً وتحديثات دورية للحفاظ على موقعك.',
            features: [
                'مراقبة 24/7',
                'تحديثات أمنية',
                'نسخ احتياطية',
                'إصلاح الأخطاء',
                'تحسينات مستمرة'
            ],
            deliverables: ['تقارير شهرية', 'دعم فني سريع', 'تحديثات منتظمة'],
            timeline: 'عقد شهري/سنوي',
            color: '#ef4444'
        }
    ]

    const process = [
        {
            step: '01',
            title: 'الاستشارة',
            description: 'نفهم احتياجاتك وأهدافك بالتفصيل'
        },
        {
            step: '02',
            title: 'التخطيط',
            description: 'نضع خطة عمل واضحة ومفصلة'
        },
        {
            step: '03',
            title: 'التصميم',
            description: 'نصمم واجهات احترافية تناسب هويتك'
        },
        {
            step: '04',
            title: 'التطوير',
            description: 'نبني موقعك بأحدث التقنيات'
        },
        {
            step: '05',
            title: 'الاختبار',
            description: 'نختبر كل شيء لضمان الجودة'
        },
        {
            step: '06',
            title: 'الإطلاق',
            description: 'نطلق مشروعك ونتابع معك'
        }
    ]

    return (
        <div className="services-page">
            {/* Hero */}
            <section className="services-hero">
                <div className="container">
                    <h1>خدماتنا</h1>
                    <p>نقدم مجموعة شاملة من الخدمات الرقمية لتحويل أفكارك إلى واقع</p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section">
                <div className="container">
                    <div className="services-list">
                        {services.map((service, index) => (
                            <div
                                key={service.id}
                                id={service.id}
                                className={`service-detail ${index % 2 === 1 ? 'reverse' : ''}`}
                            >
                                <div className="service-content">
                                    <div className="service-header">
                                        <span className="service-icon-lg" style={{ background: `${service.color}20`, color: service.color }}>
                                            {service.icon}
                                        </span>
                                        <h2>{service.title}</h2>
                                    </div>
                                    <p className="service-desc">{service.description}</p>

                                    <div className="service-features">
                                        <h4>المميزات</h4>
                                        <ul>
                                            {service.features.map((feature, i) => (
                                                <li key={i}>
                                                    <svg viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="2">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="service-meta">
                                        <div className="meta-item">
                                            <span className="meta-label">المدة المتوقعة</span>
                                            <span className="meta-value">{service.timeline}</span>
                                        </div>
                                    </div>

                                    <Link to="/contact" className="btn btn-primary" style={{ background: service.color }}>
                                        اطلب هذه الخدمة
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </div>

                                <div className="service-visual" style={{ '--accent': service.color }}>
                                    <div className="visual-card">
                                        <span className="visual-icon">{service.icon}</span>
                                        <div className="visual-lines">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section process-section">
                <div className="container">
                    <h2 className="section-title">منهجية العمل</h2>
                    <p className="section-subtitle">نتبع منهجية واضحة ومنظمة لضمان نجاح مشروعك</p>

                    <div className="process-grid">
                        {process.map((step, index) => (
                            <div key={index} className="process-step">
                                <div className="step-number">{step.step}</div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="services-cta">
                <div className="container">
                    <h2>لم تجد ما تبحث عنه؟</h2>
                    <p>تواصل معنا وسنجد الحل المناسب لاحتياجاتك</p>
                    <Link to="/contact" className="btn btn-primary btn-lg">
                        تواصل معنا
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Services
