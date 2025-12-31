import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
    const values = [
        {
            icon: '🎯',
            title: 'الجودة',
            description: 'نلتزم بأعلى معايير الجودة في كل مشروع'
        },
        {
            icon: '⚡',
            title: 'السرعة',
            description: 'ننجز المشاريع في الوقت المحدد دون تأخير'
        },
        {
            icon: '💡',
            title: 'الإبداع',
            description: 'نقدم حلولاً مبتكرة ومميزة لكل عميل'
        },
        {
            icon: '🤝',
            title: 'الشفافية',
            description: 'تواصل واضح ومستمر طوال فترة المشروع'
        }
    ]

    const team = [
        {
            name: 'عبدالرزاق مفتاحي',
            role: 'المؤسس والمطور الرئيسي',
            description: 'مطوّر ويب ومصمم أنظمة رقمية بخبرة تزيد عن 5 سنوات',
            image: 'https://ui-avatars.com/api/?name=عبدالرزاق+مفتاحي&background=6366f1&color=fff&size=200'
        }
    ]

    const milestones = [
        { year: '2019', title: 'البداية', description: 'انطلاق الرحلة في عالم تطوير الويب' },
        { year: '2020', title: 'أول 50 مشروع', description: 'إنجاز أول 50 مشروع بنجاح' },
        { year: '2022', title: 'توسيع الخدمات', description: 'إضافة خدمات SEO والتجارة الإلكترونية' },
        { year: '2024', title: 'إطلاق إيدوفيا', description: 'تأسيس منصة إيدوفيا المتكاملة' }
    ]

    return (
        <div className="about-page">
            {/* Hero */}
            <section className="about-hero">
                <div className="container">
                    <h1>من نحن</h1>
                    <p>نحول الأفكار إلى تجارب رقمية استثنائية</p>
                </div>
            </section>

            {/* About Content */}
            <section className="section about-content-section">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-text">
                            <span className="about-label">قصتنا</span>
                            <h2>رؤيتنا ورسالتنا</h2>
                            <p>
                                إيدوفيا منصة خدمات ويب رقمية متكاملة، تأسست بهدف تقديم حلول رقمية
                                احترافية تساعد الشركات والأفراد على التميز في العالم الرقمي.
                            </p>
                            <p>
                                نؤمن بأن كل مشروع يستحق اهتماماً خاصاً، لذلك نعمل عن قرب مع عملائنا
                                لفهم احتياجاتهم وتحويل أفكارهم إلى واقع يتجاوز التوقعات.
                            </p>
                            <div className="about-stats">
                                <div className="about-stat">
                                    <span className="stat-num">150+</span>
                                    <span className="stat-text">مشروع منجز</span>
                                </div>
                                <div className="about-stat">
                                    <span className="stat-num">98%</span>
                                    <span className="stat-text">رضا العملاء</span>
                                </div>
                                <div className="about-stat">
                                    <span className="stat-num">5+</span>
                                    <span className="stat-text">سنوات خبرة</span>
                                </div>
                            </div>
                        </div>
                        <div className="about-visual">
                            <div className="visual-wrapper">
                                <div className="visual-box box-1">
                                    <span>🚀</span>
                                </div>
                                <div className="visual-box box-2">
                                    <span>💻</span>
                                </div>
                                <div className="visual-box box-3">
                                    <span>🎨</span>
                                </div>
                                <div className="visual-circle"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section values-section">
                <div className="container">
                    <h2 className="section-title">قيمنا</h2>
                    <p className="section-subtitle">المبادئ التي نلتزم بها في كل مشروع</p>

                    <div className="values-grid grid grid-4">
                        {values.map((value, i) => (
                            <div key={i} className="value-card">
                                <div className="value-icon">{value.icon}</div>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section timeline-section">
                <div className="container">
                    <h2 className="section-title">مسيرتنا</h2>
                    <p className="section-subtitle">محطات مهمة في رحلتنا</p>

                    <div className="timeline">
                        {milestones.map((milestone, i) => (
                            <div key={i} className="timeline-item">
                                <div className="timeline-marker">
                                    <span className="timeline-year">{milestone.year}</span>
                                </div>
                                <div className="timeline-content">
                                    <h3>{milestone.title}</h3>
                                    <p>{milestone.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section team-section">
                <div className="container">
                    <h2 className="section-title">فريقنا</h2>
                    <p className="section-subtitle">الأشخاص الذين يصنعون الفرق</p>

                    <div className="team-grid">
                        {team.map((member, i) => (
                            <div key={i} className="team-card">
                                <div className="team-image">
                                    <img src={member.image} alt={member.name} />
                                </div>
                                <div className="team-info">
                                    <h3>{member.name}</h3>
                                    <span className="team-role">{member.role}</span>
                                    <p>{member.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="developer-note">
                        <div className="note-icon">💻</div>
                        <p>
                            تم تطوير هذه المنصة بواسطة <strong>عبدالرزاق مفتاحي</strong>،
                            مطوّر ويب ومصمم أنظمة رقمية.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="about-cta">
                <div className="container">
                    <h2>هل أنت جاهز للعمل معنا؟</h2>
                    <p>دعنا نحول فكرتك إلى مشروع ناجح</p>
                    <Link to="/contact" className="btn btn-primary btn-lg">
                        تواصل معنا
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default About
