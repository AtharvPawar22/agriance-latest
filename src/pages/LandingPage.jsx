import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowRight, Shield, FileCheck, Users, Landmark,
    Lock, CheckCircle, TrendingUp, Leaf, ChevronRight,
    BookOpen, Sprout, Wheat, Volume2
} from 'lucide-react';

/* ── Animated Counter ── */
const Counter = ({ end, suffix = '', duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;
        let start = 0;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, 16);
        return () => clearInterval(timer);
    }, [started, end, duration]);

    return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

const LandingPage = () => {
    const { t, setLanguage, language } = useTranslation();
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/roles');
    };

    const stagger = {
        hidden: {},
        show: { transition: { staggerChildren: 0.1 } }
    };

    const fadeUp = {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }
    };

    const blogPosts = [
        {
            category: '🌾 Crop Guidance',
            title: language === 'mr' ? 'रब्बी पिकांसाठी सर्वोत्तम पद्धती' : language === 'hi' ? 'रबी फसलों के लिए सर्वोत्तम अभ्यास' : 'Best Practices for Rabi Season Crops',
            excerpt: language === 'mr' ? 'गहू, हरभरा आणि मोहरीसाठी व्यावहारिक मार्गदर्शक...' : language === 'hi' ? 'गेहूं, चना और सरसों के लिए व्यावहारिक मार्गदर्शिका...' : 'A practical guide for wheat, gram, and mustard farming through the winter season...',
            readTime: '5 min',
        },
        {
            category: '💰 Loan Education',
            title: language === 'mr' ? 'कृषी कर्ज कसे मिळवावे' : language === 'hi' ? 'कृषि ऋण कैसे प्राप्त करें' : 'How to Access Agricultural Loans',
            excerpt: language === 'mr' ? 'करार-आधारित कर्ज प्रणाली समजून घ्या...' : language === 'hi' ? 'अनुबंध-आधारित ऋण प्रणाली को समझें...' : 'Understanding contract-backed lending and how it reduces farmer burden...',
            readTime: '4 min',
        },
        {
            category: '📈 Market Trends',
            title: language === 'mr' ? 'सोयाबीन बाजार दृष्टीकोन २०२६' : language === 'hi' ? 'सोयाबीन बाजार दृष्टिकोण 2026' : 'Soybean Market Outlook 2026',
            excerpt: language === 'mr' ? 'बाजारातील ट्रेंड आणि किमतीचा अंदाज...' : language === 'hi' ? 'बाजार रुझान और मूल्य पूर्वानुमान...' : 'Market trends and price forecasts for the upcoming season...',
            readTime: '3 min',
        },
    ];

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
            {/* ═══ HERO ═══ */}
            <section className="texture-overlay" style={{
                padding: '5rem 2rem 6rem',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Decorative gradient orbs */}
                <div style={{
                    position: 'absolute',
                    top: '-20%',
                    right: '-10%',
                    width: '600px',
                    height: '600px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(15,61,46,0.04) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '-30%',
                    left: '-10%',
                    width: '500px',
                    height: '500px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(194,110,61,0.03) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="show"
                    style={{
                        maxWidth: '1100px',
                        margin: '0 auto',
                        position: 'relative',
                        zIndex: 1,
                    }}
                >
                    {/* Trust Pill */}
                    <motion.div variants={fadeUp} style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.45rem 1rem',
                        background: 'var(--primary-surface)',
                        borderRadius: 'var(--radius-full)',
                        color: 'var(--primary)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        marginBottom: '2rem',
                        border: '1px solid rgba(15,61,46,0.08)',
                    }}>
                        <Shield size={15} />
                        <span>{language === 'mr' ? 'कृषीसाठी विश्वासाचा पाया' : language === 'hi' ? 'कृषि के लिए विश्वास का आधार' : 'Trust Infrastructure for Agriculture'}</span>
                    </motion.div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1.2fr 0.8fr',
                        gap: '4rem',
                        alignItems: 'center',
                    }}>
                        {/* Left — Copy */}
                        <div>
                            <motion.h1 variants={fadeUp} className="text-display" style={{
                                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                marginBottom: '1.5rem',
                                color: 'var(--text-main)',
                                lineHeight: 1.1,
                            }}>
                                {language === 'mr'
                                    ? <>शेतकरी, व्यापारी आणि बँकांना<br /><span style={{ color: 'var(--primary)' }}>विश्वासाने</span> जोडतो</>
                                    : language === 'hi'
                                        ? <>किसानों, व्यापारियों और बैंकों को<br /><span style={{ color: 'var(--primary)' }}>विश्वास से</span> जोड़ता है</>
                                        : <>Connecting farmers,<br />businesses & banks<br />through <span style={{ color: 'var(--primary)' }}>verified trust</span></>
                                }
                            </motion.h1>

                            <motion.p variants={fadeUp} style={{
                                fontSize: '1.15rem',
                                color: 'var(--text-muted)',
                                maxWidth: '520px',
                                marginBottom: '2.5rem',
                                lineHeight: 1.7,
                            }}>
                                {language === 'mr'
                                    ? 'हमीभावासह करार शेती, सुलभ कर्ज, आणि पारदर्शक व्यापार — सर्व एकाच ठिकाणी.'
                                    : language === 'hi'
                                        ? 'गारंटीड मूल्य अनुबंध खेती, आसान ऋण, और पारदर्शी व्यापार — सब एक जगह।'
                                        : 'Guaranteed-price contract farming, easy agricultural loans, and transparent trade — all in one secure platform.'
                                }
                            </motion.p>

                            <motion.div variants={fadeUp} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <button
                                    onClick={handleGetStarted}
                                    className="btn btn-primary btn-lg"
                                    style={{ gap: '0.6rem' }}
                                >
                                    {language === 'mr' ? 'सुरू करा' : language === 'hi' ? 'शुरू करें' : 'Get Started'}
                                    <ArrowRight size={18} />
                                </button>
                                <a
                                    href="#how-it-works"
                                    className="btn btn-secondary btn-lg"
                                >
                                    {language === 'mr' ? 'कसे काम करते' : language === 'hi' ? 'कैसे काम करता है' : 'How It Works'}
                                </a>
                            </motion.div>

                            {/* Trust Markers */}
                            <motion.div variants={fadeUp} style={{
                                display: 'flex',
                                gap: '2rem',
                                marginTop: '3rem',
                                paddingTop: '2rem',
                                borderTop: '1px solid var(--border)',
                            }}>
                                {[
                                    { icon: <Lock size={14} />, text: language === 'mr' ? 'AES-256 सुरक्षित' : language === 'hi' ? 'AES-256 सुरक्षित' : 'AES-256 Encrypted' },
                                    { icon: <FileCheck size={14} />, text: language === 'mr' ? 'करार सत्यापित' : language === 'hi' ? 'अनुबंध सत्यापित' : 'Contracts Verified' },
                                    { icon: <Shield size={14} />, text: language === 'mr' ? 'बँक श्रेणी सुरक्षा' : language === 'hi' ? 'बैंक ग्रेड सुरक्षा' : 'Bank-Grade Security' },
                                ].map((item, i) => (
                                    <div key={i} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.4rem',
                                        fontSize: '0.8rem',
                                        color: 'var(--text-muted)',
                                        fontWeight: 500,
                                    }}>
                                        <span style={{ color: 'var(--primary)' }}>{item.icon}</span>
                                        {item.text}
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right — Language Card + Quick Stats */}
                        <motion.div variants={fadeUp}>
                            <div style={{
                                background: 'var(--bg-card)',
                                borderRadius: 'var(--radius-lg)',
                                padding: '2rem',
                                border: '1px solid var(--border)',
                                boxShadow: 'var(--shadow-lg)',
                            }}>
                                <div style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                    color: 'var(--text-faint)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.06em',
                                    marginBottom: '1rem',
                                }}>
                                    {language === 'mr' ? 'भाषा निवडा' : language === 'hi' ? 'भाषा चुनें' : 'Select Language'}
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
                                    {[
                                        { code: 'en', label: 'English', native: 'English' },
                                        { code: 'hi', label: 'हिन्दी', native: 'Hindi' },
                                        { code: 'mr', label: 'मराठी', native: 'Marathi' },
                                    ].map(l => (
                                        <button
                                            key={l.code}
                                            onClick={() => setLanguage(l.code)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                padding: '0.9rem 1.25rem',
                                                borderRadius: 'var(--radius-sm)',
                                                border: language === l.code ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                                                background: language === l.code ? 'var(--primary-surface)' : 'var(--bg-card)',
                                                cursor: 'pointer',
                                                transition: 'var(--transition-fast)',
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <span style={{
                                                    fontSize: '1.1rem',
                                                    fontWeight: 700,
                                                    color: language === l.code ? 'var(--primary)' : 'var(--text-main)',
                                                }}>{l.label}</span>
                                                <span style={{ fontSize: '0.82rem', color: 'var(--text-faint)' }}>{l.native}</span>
                                            </div>
                                            {language === l.code ? (
                                                <CheckCircle size={18} color="var(--primary)" />
                                            ) : (
                                                <ChevronRight size={18} color="var(--text-faint)" />
                                            )}
                                        </button>
                                    ))}
                                </div>

                                {/* Quick Stats */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '0.75rem',
                                }}>
                                    {[
                                        { value: <Counter end={1200} suffix="+" />, label: language === 'mr' ? 'शेतकरी' : language === 'hi' ? 'किसान' : 'Farmers' },
                                        { value: <Counter end={340} suffix="+" />, label: language === 'mr' ? 'करार' : language === 'hi' ? 'अनुबंध' : 'Contracts' },
                                        { value: <Counter end={98} suffix="%" />, label: language === 'mr' ? 'विश्वसनीयता' : language === 'hi' ? 'विश्वसनीयता' : 'Reliability' },
                                        { value: '₹4.5Cr+', label: language === 'mr' ? 'वितरित' : language === 'hi' ? 'वितरित' : 'Disbursed' },
                                    ].map((s, i) => (
                                        <div key={i} style={{
                                            padding: '0.85rem',
                                            background: 'var(--bg-subtle)',
                                            borderRadius: 'var(--radius-sm)',
                                            textAlign: 'center',
                                        }}>
                                            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                                                {s.value}
                                            </div>
                                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500, marginTop: '0.15rem' }}>
                                                {s.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* ═══ HOW IT WORKS ═══ */}
            <section id="how-it-works" style={{
                padding: '5rem 2rem',
                background: 'var(--bg-card)',
                borderTop: '1px solid var(--border-light)',
                borderBottom: '1px solid var(--border-light)',
            }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center', marginBottom: '4rem' }}
                    >
                        <div style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            color: 'var(--secondary)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: '0.75rem',
                        }}>
                            {language === 'mr' ? 'कसे काम करते' : language === 'hi' ? 'कैसे काम करता है' : 'How It Works'}
                        </div>
                        <h2 className="text-display" style={{
                            fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                            marginBottom: '1rem',
                        }}>
                            {language === 'mr' ? 'तीन सोप्या पायऱ्या' : language === 'hi' ? 'तीन आसान कदम' : 'Three Simple Steps'}
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '550px', margin: '0 auto' }}>
                            {language === 'mr'
                                ? 'शेतकरी ते बाजार — पारदर्शक, सुरक्षित, आणि योग्य किमतीत.'
                                : language === 'hi'
                                    ? 'किसान से बाजार तक — पारदर्शी, सुरक्षित, और उचित मूल्य पर।'
                                    : 'From farm to market — transparent, secure, and at fair prices.'
                            }
                        </p>
                    </motion.div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '2rem',
                    }}>
                        {[
                            {
                                step: '01',
                                icon: <Sprout size={28} />,
                                color: 'var(--primary)',
                                bg: 'var(--primary-surface)',
                                title: language === 'mr' ? 'नोंदणी करा' : language === 'hi' ? 'पंजीकरण करें' : 'Register & Verify',
                                desc: language === 'mr' ? 'KYC पूर्ण करा, पीक निवडा, आणि तुमचे प्रोफाइल सत्यापित करा.' : language === 'hi' ? 'KYC पूरा करें, फसल चुनें, और अपनी प्रोफ़ाइल सत्यापित करें।' : 'Complete KYC, select your crops, and get your profile verified on the platform.',
                            },
                            {
                                step: '02',
                                icon: <FileCheck size={28} />,
                                color: 'var(--secondary)',
                                bg: 'var(--secondary-surface)',
                                title: language === 'mr' ? 'करार तयार करा' : language === 'hi' ? 'अनुबंध बनाएं' : 'Create Contracts',
                                desc: language === 'mr' ? 'हमीभावासह डिजिटल करार. कोणताही मध्यस्थ नाही.' : language === 'hi' ? 'गारंटीड कीमत के साथ डिजिटल अनुबंध। कोई बिचौलिया नहीं।' : 'Digital contracts with guaranteed pricing. No middlemen, no hidden fees.',
                            },
                            {
                                step: '03',
                                icon: <Landmark size={28} />,
                                color: 'var(--info)',
                                bg: 'var(--info-surface)',
                                title: language === 'mr' ? 'कर्ज आणि देयक' : language === 'hi' ? 'ऋण और भुगतान' : 'Loans & Payments',
                                desc: language === 'mr' ? 'करारावर आधारित कर्ज. वेळेवर देयक. पूर्ण पारदर्शकता.' : language === 'hi' ? 'अनुबंध-आधारित ऋण। समय पर भुगतान। पूर्ण पारदर्शिता।' : 'Contract-backed loans. Timely payments. Full transparency at every step.',
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                style={{
                                    padding: '2.5rem 2rem',
                                    borderRadius: 'var(--radius-lg)',
                                    border: '1px solid var(--border)',
                                    background: 'var(--bg-main)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                }}
                            >
                                <div style={{
                                    position: 'absolute',
                                    top: '1.5rem',
                                    right: '1.5rem',
                                    fontSize: '3.5rem',
                                    fontWeight: 800,
                                    color: 'var(--border)',
                                    lineHeight: 1,
                                    fontFamily: 'var(--font-display)',
                                }}>
                                    {item.step}
                                </div>
                                <div style={{
                                    width: '56px',
                                    height: '56px',
                                    borderRadius: 'var(--radius-md)',
                                    background: item.bg,
                                    color: item.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                }}>
                                    {item.icon}
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                                    {item.title}
                                </h3>
                                <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, fontSize: '0.95rem' }}>
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ SECURITY & TRUST ═══ */}
            <section id="security" style={{
                padding: '5rem 2rem',
                background: 'var(--primary)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    opacity: 0.04,
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v20.5z\' fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
                    pointerEvents: 'none',
                }} />

                <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center', marginBottom: '4rem' }}
                    >
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.4rem 1rem',
                            background: 'rgba(255,255,255,0.1)',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            marginBottom: '1.5rem',
                            border: '1px solid rgba(255,255,255,0.15)',
                        }}>
                            <Lock size={14} /> {language === 'mr' ? 'बँक-दर्जाची सुरक्षा' : language === 'hi' ? 'बैंक-स्तरीय सुरक्षा' : 'Bank-Grade Security'}
                        </div>
                        <h2 className="text-display" style={{
                            fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                            marginBottom: '1rem',
                            color: 'white',
                        }}>
                            {language === 'mr' ? 'तुमचा डेटा सुरक्षित आहे' : language === 'hi' ? 'आपका डेटा सुरक्षित है' : 'Your Data is Protected'}
                        </h2>
                        <p style={{ opacity: 0.75, fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto' }}>
                            {language === 'mr'
                                ? 'आर्थिक दर्जाच्या एन्क्रिप्शनने तुमची माहिती आणि करार संरक्षित.'
                                : language === 'hi'
                                    ? 'वित्तीय स्तर के एन्क्रिप्शन से आपकी जानकारी और अनुबंध सुरक्षित।'
                                    : 'Financial-grade encryption protects your information and contracts at every step.'
                            }
                        </p>
                    </motion.div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '1.5rem',
                    }}>
                        {[
                            {
                                icon: <Lock size={24} />,
                                title: language === 'mr' ? 'AES-256 एन्क्रिप्शन' : language === 'hi' ? 'AES-256 एन्क्रिप्शन' : 'AES-256 Encryption',
                                desc: language === 'mr' ? 'सर्व डेटा एन्क्रिप्टेड' : language === 'hi' ? 'सभी डेटा एन्क्रिप्टेड' : 'All data encrypted at rest and in transit',
                            },
                            {
                                icon: <Shield size={24} />,
                                title: language === 'mr' ? 'करार सत्यापन' : language === 'hi' ? 'अनुबंध सत्यापन' : 'Contract Verification',
                                desc: language === 'mr' ? 'डिजिटल स्वाक्षरी' : language === 'hi' ? 'डिजिटल हस्ताक्षर' : 'Digital signatures with audit trail',
                            },
                            {
                                icon: <Users size={24} />,
                                title: language === 'mr' ? 'KYC सत्यापन' : language === 'hi' ? 'KYC सत्यापन' : 'KYC Verified',
                                desc: language === 'mr' ? 'प्रत्येक वापरकर्ता सत्यापित' : language === 'hi' ? 'प्रत्येक उपयोगकर्ता सत्यापित' : 'Every user verified before participation',
                            },
                            {
                                icon: <TrendingUp size={24} />,
                                title: language === 'mr' ? 'पारदर्शक शुल्क' : language === 'hi' ? 'पारदर्शी शुल्क' : 'Transparent Fees',
                                desc: language === 'mr' ? 'कोणतेही लपलेले शुल्क नाही' : language === 'hi' ? 'कोई छिपा हुआ शुल्क नहीं' : 'No hidden charges, every fee explained',
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                style={{
                                    padding: '2rem 1.5rem',
                                    background: 'rgba(255,255,255,0.06)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: 'var(--radius-md)',
                                    backdropFilter: 'blur(8px)',
                                }}
                            >
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: 'rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.25rem',
                                }}>
                                    {item.icon}
                                </div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>{item.title}</h3>
                                <p style={{ opacity: 0.65, fontSize: '0.88rem', lineHeight: 1.5 }}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ BLOG PREVIEW ═══ */}
            <section style={{
                padding: '5rem 2rem',
                background: 'var(--bg-main)',
            }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                            marginBottom: '3rem',
                        }}
                    >
                        <div>
                            <div style={{
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                color: 'var(--secondary)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                marginBottom: '0.75rem',
                            }}>
                                {language === 'mr' ? 'ज्ञान केंद्र' : language === 'hi' ? 'ज्ञान केंद्र' : 'Knowledge Center'}
                            </div>
                            <h2 className="text-display" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                                {language === 'mr' ? 'नवीनतम लेख' : language === 'hi' ? 'नवीनतम लेख' : 'Latest Articles'}
                            </h2>
                        </div>
                        <button
                            onClick={() => navigate('/blog')}
                            className="btn btn-ghost"
                            style={{ gap: '0.4rem', color: 'var(--primary)', fontWeight: 600 }}
                        >
                            {language === 'mr' ? 'सर्व पहा' : language === 'hi' ? 'सभी देखें' : 'View All'} <ArrowRight size={16} />
                        </button>
                    </motion.div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '1.5rem',
                    }}>
                        {blogPosts.map((post, i) => (
                            <motion.article
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="card card-interactive"
                                style={{
                                    padding: '1.75rem',
                                    cursor: 'pointer',
                                }}
                                onClick={() => navigate('/blog')}
                            >
                                <div style={{
                                    fontSize: '0.72rem',
                                    fontWeight: 700,
                                    color: 'var(--secondary)',
                                    marginBottom: '0.75rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.04em',
                                }}>
                                    {post.category}
                                </div>
                                <h3 style={{
                                    fontSize: '1.1rem',
                                    fontWeight: 700,
                                    marginBottom: '0.75rem',
                                    lineHeight: 1.35,
                                }}>
                                    {post.title}
                                </h3>
                                <p style={{
                                    color: 'var(--text-muted)',
                                    fontSize: '0.88rem',
                                    lineHeight: 1.6,
                                    marginBottom: '1.25rem',
                                }}>
                                    {post.excerpt}
                                </p>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                }}>
                                    <span style={{ fontSize: '0.78rem', color: 'var(--text-faint)', fontWeight: 500 }}>
                                        {post.readTime} {language === 'mr' ? 'वाचन' : language === 'hi' ? 'पढ़ना' : 'read'}
                                    </span>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.4rem',
                                        color: 'var(--primary)',
                                        fontSize: '0.82rem',
                                        fontWeight: 600,
                                    }}>
                                        <Volume2 size={14} />
                                        <span>{language === 'mr' ? 'ऐका' : language === 'hi' ? 'सुनें' : 'Listen'}</span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ CTA ═══ */}
            <section style={{
                padding: '5rem 2rem',
                background: 'var(--bg-card)',
                borderTop: '1px solid var(--border-light)',
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        maxWidth: '700px',
                        margin: '0 auto',
                        textAlign: 'center',
                    }}
                >
                    <h2 className="text-display" style={{
                        fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                        marginBottom: '1.25rem',
                    }}>
                        {language === 'mr'
                            ? 'शेतीचे भविष्य घडवा'
                            : language === 'hi'
                                ? 'कृषि का भविष्य बनाएं'
                                : 'Build the future of agriculture'
                        }
                    </h2>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '1.1rem',
                        marginBottom: '2.5rem',
                        lineHeight: 1.7,
                    }}>
                        {language === 'mr'
                            ? 'शेतकरी, व्यापारी, किंवा बँक — आजच Agriance वर सुरू करा.'
                            : language === 'hi'
                                ? 'किसान, व्यापारी, या बैंक — आज ही Agriance पर शुरू करें।'
                                : 'Whether you\'re a farmer, business, or bank — start your journey on Agriance today.'
                        }
                    </p>
                    <button onClick={handleGetStarted} className="btn btn-primary btn-lg" style={{ gap: '0.6rem' }}>
                        {language === 'mr' ? 'आता सुरू करा' : language === 'hi' ? 'अभी शुरू करें' : 'Get Started Now'}
                        <ArrowRight size={18} />
                    </button>
                </motion.div>
            </section>

            {/* ═══ FOOTER ═══ */}
            <footer style={{
                padding: '3rem 2rem',
                background: 'var(--bg-subtle)',
                borderTop: '1px solid var(--border)',
            }}>
                <div style={{
                    maxWidth: '1100px',
                    margin: '0 auto',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '8px',
                            background: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <span style={{ color: 'white', fontSize: '0.85rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>A</span>
                        </div>
                        <span style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-main)' }}>Agriance</span>
                    </div>
                    <p style={{ color: 'var(--text-faint)', fontSize: '0.82rem' }}>
                        © 2026 Agriance. {language === 'mr' ? 'सर्व हक्क राखीव.' : language === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
                    </p>
                </div>
            </footer>

            {/* ═══ RESPONSIVE ═══ */}
            <style>{`
                @media (max-width: 900px) {
                    #how-it-works [style*="grid-template-columns: repeat(3"] {
                        grid-template-columns: 1fr !important;
                    }
                }
                @media (max-width: 768px) {
                    section:first-of-type > div > div[style*="grid-template-columns: 1.2fr"] {
                        grid-template-columns: 1fr !important;
                        gap: 2rem !important;
                    }
                    #security [style*="grid-template-columns: repeat(4"] {
                        grid-template-columns: 1fr 1fr !important;
                    }
                    section [style*="grid-template-columns: repeat(3, 1fr)"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default LandingPage;
