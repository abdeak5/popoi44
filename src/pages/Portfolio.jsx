import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Portfolio.css'

const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('all')

    const categories = [
        { id: 'all', name: 'جميع الأعمال', icon: '🎯' },
        { id: 'systems', name: 'أنظمة إدارة', icon: '⚙️' },
        { id: 'websites', name: 'مواقع ويب', icon: '🌐' },
        { id: 'apps', name: 'تطبيقات', icon: '📱' },
    ]

    // مشاريعك الحقيقية
    const projects = [
        {
            id: 1,
            title: 'نظام إدارة الروضات - روضتي',
            category: 'systems',
            description: 'نظام متكامل لإدارة رياض الأطفال والروضات يشمل إدارة الطلاب، الحضور، الدفعات، والتقارير الشاملة. واجهة سهلة الاستخدام مع لوحة تحكم متقدمة.',
            image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=500&fit=crop',
            url: 'https://rawdati.rf.gd/',
            technologies: ['React', 'Firebase', 'Dashboard', 'PWA'],
            client: 'مؤسسة تعليمية',
            year: '2024',
            results: ['إدارة +500 طفل', 'تقليل الوقت 70%', 'رضا 100%']
        },
        {
            id: 2,
            title: 'شبكة رؤية للتنمية',
            category: 'websites',
            description: 'موقع احترافي لشبكة رؤية للتنمية والعمل الخيري. تصميم عصري متجاوب مع نظام إدارة محتوى سهل وتحسين SEO متقدم.',
            image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=500&fit=crop',
            url: 'https://royanetwork.org/',
            technologies: ['WordPress', 'PHP', 'SEO', 'Responsive'],
            client: 'شبكة رؤية',
            year: '2024',
            results: ['+10K زائر/شهر', 'Top 5 Google', 'سرعة 95+']
        },
        {
            id: 3,
            title: 'نظام إدارة المتاجر',
            category: 'systems',
            description: 'نظام شامل لإدارة المتاجر والمخزون والمبيعات مع تقارير مفصلة وإدارة الفواتير والعملاء. يدعم عدة فروع.',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
            url: 'https://testtestr.xo.je/',
            technologies: ['React', 'Node.js', 'MySQL', 'Charts'],
            client: 'سلسلة متاجر',
            year: '2024',
            results: ['+200% كفاءة', 'تتبع فوري', 'تقارير ذكية']
        },
        {
            id: 4,
            title: 'تطبيق مباريات 90 Plus',
            category: 'apps',
            description: 'تطبيق متابعة المباريات والنتائج الرياضية بشكل مباشر. يشمل جداول الدوريات، إحصائيات اللاعبين، وإشعارات فورية.',
            image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=500&fit=crop',
            url: '#',
            technologies: ['Flutter', 'API', 'Firebase', 'Real-time'],
            client: 'تطبيق رياضي',
            year: '2024',
            results: ['+50K تحميل', '4.8 تقييم', 'إشعارات فورية']
        },
        {
            id: 5,
            title: 'منصة إيدوفيا للخدمات',
            category: 'systems',
            description: 'منصة خدمات ويب متكاملة مع نظام طلبات، لوحة تحكم للعملاء، ولوحة إدارة. تصميم احترافي وتجربة مستخدم سلسة.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
            url: 'https://eduvia.pro/',
            technologies: ['React', 'Firebase', 'Vercel', 'PWA'],
            client: 'إيدوفيا',
            year: '2024',
            results: ['نظام متكامل', 'تجربة سلسة', '100% متجاوب']
        },
        {
            id: 6,
            title: 'موقع مؤسسة تعليمية',
            category: 'websites',
            description: 'موقع تعريفي لمؤسسة تعليمية مع نظام تسجيل الطلاب والدفع الإلكتروني وعرض البرامج التعليمية.',
            image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop',
            url: '#',
            technologies: ['Next.js', 'Stripe', 'Firebase', 'SEO'],
            client: 'مؤسسة تعليمية',
            year: '2023',
            results: ['+300 تسجيل', 'دفع آمن', 'SEO متقدم']
        }
    ]

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter)

    return (
        <div className="portfolio-page">
            {/* Hero */}
            <section className="portfolio-hero">
                <div className="portfolio-hero-bg">
                    <div className="hero-shape-1"></div>
                    <div className="hero-shape-2"></div>
                </div>
                <div className="container">
                    <h1>معرض أعمالنا</h1>
                    <p>نماذج حقيقية من المشاريع التي أنجزناها بنجاح لعملائنا</p>
                </div>
            </section>

            {/* Filter */}
            <section className="portfolio-filter">
                <div className="container">
                    <div className="filter-wrapper">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
                                onClick={() => setActiveFilter(cat.id)}
                            >
                                <span className="filter-icon">{cat.icon}</span>
                                <span>{cat.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="section portfolio-grid-section">
                <div className="container">
                    <div className="projects-grid">
                        {filteredProjects.map((project, index) => (
                            <div
                                key={project.id}
                                className="project-card-full"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="project-image-wrap">
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                    <div className="project-overlay-full">
                                        <div className="overlay-content">
                                            <div className="project-techs">
                                                {project.technologies.map((tech, i) => (
                                                    <span key={i} className="tech-badge">{tech}</span>
                                                ))}
                                            </div>
                                            {project.url !== '#' ? (
                                                <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                                    زيارة المشروع
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                                                    </svg>
                                                </a>
                                            ) : (
                                                <span className="btn btn-primary">تطبيق موبايل</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="project-content">
                                    <div className="project-meta">
                                        <span className="project-category-badge">
                                            {categories.find(c => c.id === project.category)?.icon}
                                            {categories.find(c => c.id === project.category)?.name}
                                        </span>
                                        <span className="project-year">{project.year}</span>
                                    </div>
                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>
                                    <div className="project-results">
                                        {project.results.map((result, i) => (
                                            <span key={i} className="result-item">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                                {result}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="portfolio-stats">
                <div className="container">
                    <div className="stats-wrapper">
                        <div className="stat-box">
                            <span className="stat-num">150+</span>
                            <span className="stat-text">مشروع منجز</span>
                        </div>
                        <div className="stat-box">
                            <span className="stat-num">98%</span>
                            <span className="stat-text">رضا العملاء</span>
                        </div>
                        <div className="stat-box">
                            <span className="stat-num">5+</span>
                            <span className="stat-text">سنوات خبرة</span>
                        </div>
                        <div className="stat-box">
                            <span className="stat-num">50+</span>
                            <span className="stat-text">عميل سعيد</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="portfolio-cta">
                <div className="container">
                    <div className="cta-card">
                        <h2>هل تريد مشروعاً مميزاً مثل هذه؟</h2>
                        <p>تواصل معنا وسنحول فكرتك إلى واقع رقمي مذهل</p>
                        <Link to="/contact" className="btn btn-primary btn-lg">
                            ابدأ مشروعك الآن
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Portfolio
