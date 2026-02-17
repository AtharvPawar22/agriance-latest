import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from '../contexts/LanguageContext';
import {
    BookOpen, Wheat, IndianRupee, TrendingUp, Landmark,
    Newspaper, Volume2, Clock, ArrowRight, Search, ChevronRight
} from 'lucide-react';

const BlogPage = () => {
    const { language } = useTranslation();
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        { id: 'all', emoji: '📰', label: language === 'mr' ? 'सर्व' : language === 'hi' ? 'सभी' : 'All' },
        { id: 'crop', emoji: '🌾', label: language === 'mr' ? 'पीक मार्गदर्शन' : language === 'hi' ? 'फसल मार्गदर्शन' : 'Crop Guidance' },
        { id: 'loan', emoji: '💰', label: language === 'mr' ? 'कर्ज शिक्षण' : language === 'hi' ? 'ऋण शिक्षा' : 'Loan Education' },
        { id: 'market', emoji: '📈', label: language === 'mr' ? 'बाजार ट्रेंड' : language === 'hi' ? 'बाजार रुझान' : 'Market Trends' },
        { id: 'govt', emoji: '🏛', label: language === 'mr' ? 'सरकारी योजना' : language === 'hi' ? 'सरकारी योजनाएं' : 'Govt. Schemes' },
        { id: 'news', emoji: '📰', label: language === 'mr' ? 'कृषी बातम्या' : language === 'hi' ? 'कृषि समाचार' : 'Agri News' },
    ];

    const articles = [
        {
            id: 1,
            category: 'crop',
            featured: true,
            title: language === 'mr' ? 'रब्बी हंगामासाठी सर्वोत्तम पद्धती: गहू, हरभरा आणि मोहरी' : language === 'hi' ? 'रबी सीजन के लिए सर्वोत्तम प्रथाएं: गेहूं, चना और सरसों' : 'Best Practices for Rabi Season: Wheat, Gram & Mustard',
            excerpt: language === 'mr' ? 'रब्बी हंगामात जास्तीत जास्त उत्पादन मिळवण्यासाठी शेतकऱ्यांसाठी सविस्तर मार्गदर्शक. बीज निवड, सिंचन वेळापत्रक, आणि कीड व्यवस्थापन.' : language === 'hi' ? 'रबी सीजन में अधिकतम उपज प्राप्त करने के लिए किसानों के लिए विस्तृत मार्गदर्शिका। बीज चयन, सिंचाई अनुसूची, और कीट प्रबंधन।' : 'A detailed guide for farmers to maximize yield during the Rabi season. Covers seed selection, irrigation schedules, and pest management strategies.',
            readTime: '7 min',
            date: '15 Feb 2026',
        },
        {
            id: 2,
            category: 'loan',
            title: language === 'mr' ? 'करार-आधारित कर्ज कसे काम करते: सविस्तर मार्गदर्शक' : language === 'hi' ? 'अनुबंध-आधारित ऋण कैसे काम करता है: विस्तृत मार्गदर्शिका' : 'How Contract-Backed Loans Work: A Complete Guide',
            excerpt: language === 'mr' ? 'करारावर आधारित कर्जाचे फायदे, पात्रता, आणि अर्ज प्रक्रिया समजून घ्या.' : language === 'hi' ? 'अनुबंध-आधारित ऋण के लाभ, पात्रता, और आवेदन प्रक्रिया को समझें।' : 'Understand the benefits, eligibility, and application process for contract-backed agricultural lending.',
            readTime: '5 min',
            date: '12 Feb 2026',
        },
        {
            id: 3,
            category: 'market',
            title: language === 'mr' ? 'सोयाबीन बाजार दृष्टीकोन 2026: किमती आणि मागणी' : language === 'hi' ? 'सोयाबीन बाजार दृष्टिकोण 2026: कीमतें और मांग' : 'Soybean Market Outlook 2026: Prices & Demand Forecast',
            excerpt: language === 'mr' ? 'देशांतर्गत आणि आंतरराष्ट्रीय बाजारातील ट्रेंड, निर्यात अनुमान, आणि शेतकऱ्यांसाठी सल्ला.' : language === 'hi' ? 'घरेलू और अंतरराष्ट्रीय बाजार रुझान, निर्यात अनुमान, और किसानों के लिए सलाह।' : 'Domestic and international market trends, export predictions, and practical advice for farmers.',
            readTime: '4 min',
            date: '10 Feb 2026',
        },
        {
            id: 4,
            category: 'govt',
            title: language === 'mr' ? 'PM किसान सन्मान निधी: नवीन अपडेट्स 2026' : language === 'hi' ? 'PM किसान सम्मान निधि: नवीनतम अपडेट 2026' : 'PM Kisan Samman Nidhi: Latest Updates 2026',
            excerpt: language === 'mr' ? 'पात्रता तपासा, नोंदणी प्रक्रिया, आणि किस्त स्थिती — सर्व एकाच ठिकाणी.' : language === 'hi' ? 'पात्रता जांचें, पंजीकरण प्रक्रिया, और किस्त स्थिति — सब एक जगह।' : 'Check eligibility, registration process, and installment status — all in one place.',
            readTime: '3 min',
            date: '8 Feb 2026',
        },
        {
            id: 5,
            category: 'crop',
            title: language === 'mr' ? 'सेंद्रिय शेतीकडे संक्रमण: पायरी-पायरी मार्गदर्शक' : language === 'hi' ? 'जैविक खेती में संक्रमण: चरण-दर-चरण मार्गदर्शिका' : 'Transitioning to Organic Farming: Step-by-Step Guide',
            excerpt: language === 'mr' ? 'सेंद्रिय प्रमाणीकरण, खर्च विश्लेषण, आणि बाजार संधी.' : language === 'hi' ? 'जैविक प्रमाणन, लागत विश्लेषण, और बाजार अवसर।' : 'Organic certification, cost analysis, and market opportunities for transitioning farmers.',
            readTime: '6 min',
            date: '5 Feb 2026',
        },
        {
            id: 6,
            category: 'news',
            title: language === 'mr' ? 'MSP 2026: सरकारचा नवीन निर्णय शेतकऱ्यांसाठी काय आणतो' : language === 'hi' ? 'MSP 2026: सरकार का नया निर्णय किसानों के लिए क्या लाता है' : 'MSP 2026: What the New Government Decision Means for Farmers',
            excerpt: language === 'mr' ? 'नवीन MSP दर, लागू तारीख, आणि शेतकऱ्यांवरील प्रभाव.' : language === 'hi' ? 'नए MSP दर, लागू तारीख, और किसानों पर प्रभाव।' : 'New MSP rates, effective dates, and the impact on farmers across different crops.',
            readTime: '4 min',
            date: '3 Feb 2026',
        },
    ];

    const filteredArticles = articles.filter(a => {
        const matchesCategory = activeCategory === 'all' || a.category === activeCategory;
        if (!searchQuery) return matchesCategory;
        const q = searchQuery.toLowerCase();
        return matchesCategory && (a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q));
    });

    const featuredArticle = articles.find(a => a.featured);

    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <div style={{ minHeight: 'calc(100vh - 64px)', background: 'var(--bg-main)' }}>
            {/* Header */}
            <section style={{
                padding: '3rem 2rem 2rem',
                background: 'var(--bg-card)',
                borderBottom: '1px solid var(--border-light)',
            }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                            padding: '0.35rem 0.85rem', background: 'var(--secondary-surface)',
                            borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 700,
                            color: 'var(--secondary)', marginBottom: '1rem',
                            border: '1px solid rgba(194,110,61,0.1)',
                        }}>
                            <BookOpen size={13} />
                            {language === 'mr' ? 'ज्ञान केंद्र' : language === 'hi' ? 'ज्ञान केंद्र' : 'Knowledge Center'}
                        </div>

                        <h1 className="text-display" style={{
                            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                            marginBottom: '0.75rem',
                        }}>
                            {language === 'mr' ? 'लेख आणि मार्गदर्शक' : language === 'hi' ? 'लेख और मार्गदर्शिकाएं' : 'Articles & Guides'}
                        </h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '500px' }}>
                            {language === 'mr'
                                ? 'शेती, कर्ज, बाजार, आणि सरकारी योजनांबद्दल विश्वासार्ह माहिती.'
                                : language === 'hi'
                                    ? 'खेती, ऋण, बाजार, और सरकारी योजनाओं के बारे में विश्वसनीय जानकारी।'
                                    : 'Trusted information on farming, loans, markets, and government schemes.'
                            }
                        </p>
                    </motion.div>
                </div>
            </section>

            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem' }}>
                {/* Search + Categories */}
                <div style={{
                    display: 'flex', gap: '1rem', alignItems: 'center',
                    marginBottom: '2rem', flexWrap: 'wrap',
                }}>
                    <div style={{ position: 'relative', flex: '1 1 300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            placeholder={language === 'mr' ? 'लेख शोधा...' : language === 'hi' ? 'लेख खोजें...' : 'Search articles...'}
                            style={{ width: '100%', padding: '0.8rem 1rem 0.8rem 2.75rem' }}
                        />
                    </div>
                </div>

                {/* Category Pills */}
                <div style={{
                    display: 'flex', gap: '0.4rem', marginBottom: '2rem',
                    overflowX: 'auto', paddingBottom: '0.5rem',
                }}>
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: 'var(--radius-full)',
                                border: activeCategory === cat.id ? '1.5px solid var(--primary)' : '1.5px solid var(--border)',
                                background: activeCategory === cat.id ? 'var(--primary-surface)' : 'var(--bg-card)',
                                color: activeCategory === cat.id ? 'var(--primary)' : 'var(--text-muted)',
                                fontWeight: activeCategory === cat.id ? 700 : 500,
                                fontSize: '0.85rem',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                transition: 'var(--transition-fast)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                            }}
                        >
                            <span>{cat.emoji}</span> {cat.label}
                        </button>
                    ))}
                </div>

                {/* Featured Article */}
                {activeCategory === 'all' && featuredArticle && (
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1.2fr 1fr',
                            gap: '2rem',
                            padding: '2.5rem',
                            background: 'var(--bg-card)',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--border)',
                            marginBottom: '2rem',
                            cursor: 'pointer',
                            boxShadow: 'var(--shadow-sm)',
                        }}
                    >
                        <div>
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                                padding: '0.25rem 0.6rem', background: 'var(--secondary-surface)',
                                borderRadius: 'var(--radius-full)', fontSize: '0.72rem', fontWeight: 700,
                                color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.04em',
                                marginBottom: '1rem',
                            }}>
                                ✨ {language === 'mr' ? 'मुख्य लेख' : language === 'hi' ? 'मुख्य लेख' : 'Featured'}
                            </div>
                            <h2 style={{
                                fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.3,
                                marginBottom: '0.85rem',
                            }}>
                                {featuredArticle.title}
                            </h2>
                            <p style={{
                                color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.65,
                                marginBottom: '1.5rem',
                            }}>
                                {featuredArticle.excerpt}
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--text-faint)' }}>
                                    <Clock size={14} /> {featuredArticle.readTime} {language === 'mr' ? 'वाचन' : language === 'hi' ? 'पढ़ना' : 'read'}
                                </div>
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: '0.35rem',
                                    fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer',
                                }}>
                                    <Volume2 size={14} /> {language === 'mr' ? 'ऐका' : language === 'hi' ? 'सुनें' : 'Listen'}
                                </div>
                            </div>
                        </div>
                        <div style={{
                            background: 'var(--primary-surface)',
                            borderRadius: 'var(--radius-md)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '2rem',
                        }}>
                            <Wheat size={64} color="var(--primary)" style={{ opacity: 0.3 }} />
                        </div>
                    </motion.div>
                )}

                {/* Article Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '1.25rem',
                }}>
                    {filteredArticles.filter(a => activeCategory !== 'all' || !a.featured).map((article, i) => (
                        <motion.article
                            key={article.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06 }}
                            className="card card-interactive"
                            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                        >
                            {/* Category badge */}
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                                fontSize: '0.72rem', fontWeight: 700, color: 'var(--secondary)',
                                textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.75rem',
                            }}>
                                {categories.find(c => c.id === article.category)?.emoji}{' '}
                                {categories.find(c => c.id === article.category)?.label}
                            </div>

                            <h3 style={{
                                fontSize: '1.08rem', fontWeight: 700, lineHeight: 1.35,
                                marginBottom: '0.65rem', flex: 0,
                            }}>
                                {article.title}
                            </h3>

                            <p style={{
                                color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6,
                                flex: 1, marginBottom: '1.25rem',
                            }}>
                                {article.excerpt}
                            </p>

                            <div style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                borderTop: '1px solid var(--border-light)', paddingTop: '0.85rem',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span style={{ fontSize: '0.78rem', color: 'var(--text-faint)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                        <Clock size={13} /> {article.readTime}
                                    </span>
                                    <span style={{ fontSize: '0.78rem', color: 'var(--text-faint)' }}>
                                        {article.date}
                                    </span>
                                </div>
                                <button style={{
                                    display: 'flex', alignItems: 'center', gap: '0.3rem',
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600,
                                }}>
                                    <Volume2 size={14} /> {language === 'mr' ? 'ऐका' : language === 'hi' ? 'सुनें' : 'Listen'}
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {filteredArticles.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
                        <BookOpen size={36} color="var(--text-faint)" style={{ marginBottom: '1rem' }} />
                        <p style={{ fontSize: '1rem' }}>
                            {language === 'mr' ? 'या श्रेणीत लेख नाहीत' : language === 'hi' ? 'इस श्रेणी में कोई लेख नहीं' : 'No articles found in this category'}
                        </p>
                    </div>
                )}
            </div>

            <style>{`
                @media (max-width: 768px) {
                    div[style*="grid-template-columns: 1.2fr 1fr"] { grid-template-columns: 1fr !important; }
                    div[style*="grid-template-columns: repeat(auto-fill, minmax(320px"] { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default BlogPage;
