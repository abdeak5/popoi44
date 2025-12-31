import { Link } from 'react-router-dom'
import './Home.css'

// الشعار الرسمي
const LOGO_URL = 'https://i.ibb.co/MyGYSDJm/image.png'

const Home = () => {
    const services = [
        {
            icon: '🎨',
            title: 'تصميم المواقع',
            description: 'تصاميم عصرية واحترافية تعكس هوية علامتك التجارية وتجذب عملاءك',
            color: '#6366f1'
        },
        {
            icon: '💻',
            title: 'تطوير الويب',
            description: 'مواقع سريعة ومتجاوبة مبنية بأحدث التقنيات العالمية',
            color: '#8b5cf6'
        },
        {
            icon: '🛒',
            title: 'متاجر إلكترونية',
            description: 'حلول تجارة إلكترونية متكاملة مع بوابات دفع آمنة',
            color: '#06b6d4'
        },
        {
            icon: '📱',
            title: 'تطبيقات الويب',
            description: 'تطبيقات ويب تفاعلية وأنظمة إدارة متقدمة',
            color: '#10b981'
        },
        {
            icon: '🔍',
            title: 'تحسين SEO',
            description: 'تصدر نتائج البحث وزيادة الزيارات العضوية',
            color: '#f59e0b'
        },
        {
            icon: '🔧',
            title: 'الصيانة والدعم',
            description: 'دعم فني مستمر وتحديثات دورية لمشروعك',
            color: '#ef4444'
        }
    ]

    const features = [
        {
            icon: '⚡',
            title: 'سرعة التنفيذ',
            description: 'نلتزم بالمواعيد ونسلم مشاريعنا في الوقت المحدد'
        },
        {
            icon: '🎯',
            title: 'جودة عالية',
            description: 'نهتم بأدق التفاصيل لضمان نتائج استثنائية'
        },
        {
            icon: '💬',
            title: 'تواصل مستمر',
            description: 'نظام رسائل متكامل لمتابعة مشروعك'
        },
        {
            icon: '🛡️',
            title: 'ضمان الرضا',
            description: 'نعمل حتى تحصل على النتيجة التي ترضيك'
        }
    ]

    // مشاريعك الحقيقية
    const projects = [
        {
            id: 1,
            title: 'نظام إدارة الروضات - روضتي',
            category: 'أنظمة إدارة',
            description: 'نظام متكامل لإدارة رياض الأطفال والروضات',
            image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop',
            url: 'https://rawdati.rf.gd/',
            tech: ['React', 'Firebase', 'Dashboard']
        },
        {
            id: 2,
            title: 'شبكة رؤية للتنمية',
            category: 'مواقع مؤسسات',
            description: 'موقع احترافي لشبكة رؤية للتنمية والعمل الخيري',
            image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop',
            url: 'https://royanetwork.org/',
            tech: ['WordPress', 'PHP', 'SEO']
        },
        {
            id: 3,
            title: 'نظام إدارة المتاجر',
            category: 'أنظمة إدارة',
            description: 'نظام شامل لإدارة المتاجر والمخزون والمبيعات',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
            url: 'https://testtestr.xo.je/',
            tech: ['React', 'Node.js', 'Database']
        },
        {
            id: 4,
            title: 'تطبيق مباريات 90 Plus',
            category: 'تطبيقات',
            description: 'تطبيق متابعة المباريات والنتائج الرياضية بشكل مباشر',
            image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop',
            url: '#',
            tech: ['Flutter', 'API', 'Real-time']
        }
    ]

    // الإحصائيات المحسنة
    const stats = [
        {
            number: '150+',
            label: 'مشروع منجز',
            icon: '🚀',
            description: 'مشاريع ناجحة تم تسليمها'
        },
        {
            number: '98%',
            label: 'رضا العملاء',
            icon: '⭐',
            description: 'تقييم ممتاز من عملائنا'
        },
        {
            number: '5+',
            label: 'سنوات خبرة',
            icon: '📅',
            description: 'خبرة في السوق الرقمي'
        },
        {
            number: '24/7',
            label: 'دعم فني',
            icon: '🛠️',
            description: 'متواجدون دائماً لخدمتك'
        }
    ]

    const testimonials = [
        {
            name: 'أحمد محمد',
            role: 'مدير شركة',
            content: 'تجربة رائعة مع فريق العمل، احترافية عالية وتسليم في الموعد',
            avatar: 'https://ui-avatars.com/api/?name=أحمد&background=6366f1&color=fff'
        },
        {
            name: 'سارة علي',
            role: 'صاحبة متجر',
            content: 'صمموا لي متجراً إلكترونياً مذهلاً، المبيعات تضاعفت!',
            avatar: 'https://ui-avatars.com/api/?name=سارة&background=8b5cf6&color=fff'
        },
        {
            name: 'خالد العلي',
            role: 'رائد أعمال',
            content: 'أنصح بشدة بالتعامل معهم، جودة عمل استثنائية',
            avatar: 'https://ui-avatars.com/api/?name=خالد&background=06b6d4&color=fff'
        }
    ]

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg">
                    <div className="hero-gradient"></div>
                    <div className="hero-shapes">
                        <div className="shape shape-1"></div>
                        <div className="shape shape-2"></div>
                        <div className="shape shape-3"></div>
                        <div className="shape shape-4"></div>
                    </div>
                    <div className="hero-grid-pattern"></div>
                </div>

                <div className="container hero-content">
                    <div className="hero-text">
                        <div className="hero-badge animate-slideUp">
                            <img src={LOGO_URL} alt="Logo" className="hero-badge-logo" />
                            <span>منصة خدمات متكاملة</span>
                        </div>
                        <h1 className="animate-slideUp">
                            نحول أفكارك إلى
                            <span className="gradient-text"> واقع رقمي مذهل</span>
                        </h1>
                        <p className="hero-desc animate-slideUp">
                            منصة خدمات ويب احترافية تقدم حلولاً رقمية متكاملة
                            من التصميم إلى التطوير والصيانة. نساعدك على التميز في العالم الرقمي.
                        </p>
                        <div className="hero-buttons animate-slideUp">
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                <span>ابدأ مشروعك الآن</span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                            <Link to="/portfolio" className="btn btn-secondary btn-lg">
                                شاهد أعمالنا
                            </Link>
                        </div>

                        <div className="hero-note animate-slideUp">
                            <span>💰</span>
                            <span>الأسعار تحدد بالاتفاق حسب متطلبات كل مشروع</span>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-mockup">
                            <div className="mockup-window">
                                <div className="mockup-header">
                                    <span></span><span></span><span></span>
                                </div>
                                <div className="mockup-content">
                                    <div className="mockup-nav"></div>
                                    <div className="mockup-hero-block"></div>
                                    <div className="mockup-cards">
                                        <div className="mockup-card"></div>
                                        <div className="mockup-card"></div>
                                        <div className="mockup-card"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="floating-card card-1 animate-float">
                                <span>🚀</span>
                                <p>أداء فائق</p>
                            </div>
                            <div className="floating-card card-2 animate-float" style={{ animationDelay: '0.5s' }}>
                                <span>💬</span>
                                <p>نظام رسائل</p>
                            </div>
                            <div className="floating-card card-3 animate-float" style={{ animationDelay: '1s' }}>
                                <span>📁</span>
                                <p>رفع الملفات</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hero-scroll">
                    <span>اكتشف المزيد</span>
                    <div className="scroll-indicator">
                        <div className="scroll-dot"></div>
                    </div>
                </div>
            </section>

            {/* Stats Section - محسّن */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid-enhanced">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-item-enhanced">
                                <div className="stat-icon-wrapper">
                                    <span className="stat-emoji">{stat.icon}</span>
                                </div>
                                <div className="stat-content">
                                    <span className="stat-number-big">{stat.number}</span>
                                    <span className="stat-label-main">{stat.label}</span>
                                    <span className="stat-description">{stat.description}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section services-section" id="services">
                <div className="container">
                    <h2 className="section-title">خدماتنا المميزة</h2>
                    <p className="section-subtitle">
                        نقدم مجموعة شاملة من الخدمات الرقمية المتكاملة لتلبية جميع احتياجاتك وتحقيق أهداف عملك
                    </p>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div key={index} className="service-card" style={{ '--accent': service.color }}>
                                <div className="service-icon-wrap">
                                    <div className="service-icon">{service.icon}</div>
                                </div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <Link to="/services" className="service-link">
                                    <span>اعرف المزيد</span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section features-section">
                <div className="container">
                    <div className="features-wrapper">
                        <div className="features-text">
                            <span className="section-label">لماذا نحن</span>
                            <h2>لماذا <span className="text-gradient">تختارنا</span>؟</h2>
                            <p>
                                نلتزم بأعلى معايير الجودة والاحترافية في كل مشروع نعمل عليه.
                                نحن لا نبني مواقع فقط، بل نبني نجاحات.
                            </p>
                        </div>
                        <div className="features-grid">
                            {features.map((feature, index) => (
                                <div key={index} className="feature-card">
                                    <div className="feature-icon">{feature.icon}</div>
                                    <div className="feature-info">
                                        <h4>{feature.title}</h4>
                                        <p>{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Portfolio Preview */}
            <section className="section portfolio-section" id="portfolio">
                <div className="container">
                    <h2 className="section-title">أحدث أعمالنا</h2>
                    <p className="section-subtitle">
                        نماذج حقيقية من المشاريع التي أنجزناها بنجاح لعملائنا
                    </p>
                    <div className="portfolio-grid">
                        {projects.map((project) => (
                            <div key={project.id} className="project-card">
                                <div className="project-image">
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                    <div className="project-overlay">
                                        <div className="project-tech-tags">
                                            {project.tech.map((t, i) => (
                                                <span key={i} className="tech-tag">{t}</span>
                                            ))}
                                        </div>
                                        {project.url !== '#' ? (
                                            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                                زيارة المشروع
                                            </a>
                                        ) : (
                                            <span className="btn btn-primary">تطبيق موبايل</span>
                                        )}
                                    </div>
                                </div>
                                <div className="project-info">
                                    <span className="project-category">{project.category}</span>
                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="section-cta">
                        <Link to="/portfolio" className="btn btn-secondary btn-lg">
                            عرض جميع الأعمال
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section testimonials-section">
                <div className="container">
                    <h2 className="section-title">ماذا يقول عملاؤنا</h2>
                    <p className="section-subtitle">
                        آراء حقيقية من عملاء سعداء بخدماتنا
                    </p>
                    <div className="testimonials-grid">
                        {testimonials.map((testimonial, i) => (
                            <div key={i} className="testimonial-card">
                                <div className="testimonial-quote">"</div>
                                <p className="testimonial-content">{testimonial.content}</p>
                                <div className="testimonial-author">
                                    <img src={testimonial.avatar} alt={testimonial.name} />
                                    <div className="author-info">
                                        <strong>{testimonial.name}</strong>
                                        <span>{testimonial.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="cta-bg">
                    <div className="cta-shape cta-shape-1"></div>
                    <div className="cta-shape cta-shape-2"></div>
                </div>
                <div className="container">
                    <div className="cta-content">
                        <h2>جاهز لتحويل فكرتك إلى واقع؟</h2>
                        <p>
                            تواصل معنا اليوم واحصل على استشارة مجانية لمشروعك الرقمي
                        </p>
                        <div className="cta-buttons">
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                ابدأ الآن
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                            <a href="https://wa.me/213783809775" className="btn btn-ghost btn-lg" target="_blank" rel="noopener noreferrer">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                واتساب
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
