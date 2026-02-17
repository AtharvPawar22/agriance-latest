import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from '../../contexts/LanguageContext';
import { motion } from 'framer-motion';
import {
    FileText, Wheat, Banknote, Package, ArrowRight,
    CheckCircle, Clock, Circle, TrendingUp, Sun,
    IndianRupee, BarChart3, Leaf, AlertCircle
} from 'lucide-react';
import { farmerService } from '../../services/database';

const FarmerDashboard = () => {
    const { user } = useAuth();
    const { t, language } = useTranslation();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [contracts, setContracts] = useState([]);
    const [loans, setLoans] = useState([]);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                const [contractRes, loanRes, profileRes] = await Promise.allSettled([
                    farmerService.getFarmerContracts?.(user.id),
                    farmerService.getFarmerLoans?.(user.id),
                    farmerService.getFarmerProfile?.(user.id),
                ]);
                if (contractRes.status === 'fulfilled') setContracts(contractRes.value?.data || []);
                if (loanRes.status === 'fulfilled') setLoans(loanRes.value?.data || []);
                if (profileRes.status === 'fulfilled') setProfile(profileRes.value?.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        const timeout = setTimeout(() => setLoading(false), 3000);
        return () => clearTimeout(timeout);
    }, [user]);

    const getGreeting = () => {
        const hour = new Date().getHours();
        const name = profile?.full_name || user?.email?.split('@')[0] || '';
        if (language === 'mr') {
            if (hour < 12) return `सुप्रभात, ${name} 🌅`;
            if (hour < 17) return `शुभ दुपार, ${name} ☀️`;
            return `शुभ संध्याकाळ, ${name} 🌙`;
        }
        if (language === 'hi') {
            if (hour < 12) return `सुप्रभात, ${name} 🌅`;
            if (hour < 17) return `शुभ दोपहर, ${name} ☀️`;
            return `शुभ संध्या, ${name} 🌙`;
        }
        if (hour < 12) return `Good morning, ${name} 🌅`;
        if (hour < 17) return `Good afternoon, ${name} ☀️`;
        return `Good evening, ${name} 🌙`;
    };

    const activeContracts = contracts.filter(c => c.status === 'active' || c.status === 'signed');
    const totalEarnings = contracts.reduce((sum, c) => sum + (c.total_value || c.price_per_unit * c.quantity || 0), 0);

    const timelineSteps = [
        {
            label: language === 'mr' ? 'करार' : language === 'hi' ? 'अनुबंध' : 'Contract',
            status: activeContracts.length > 0 ? 'completed' : 'pending',
        },
        {
            label: language === 'mr' ? 'पीक सत्यापन' : language === 'hi' ? 'फसल सत्यापन' : 'Crop Check',
            status: activeContracts.length > 0 ? 'completed' : 'pending',
        },
        {
            label: language === 'mr' ? 'बँक मंजुरी' : language === 'hi' ? 'बैंक स्वीकृति' : 'Bank Review',
            status: loans.length > 0 ? 'completed' : activeContracts.length > 0 ? 'active' : 'pending',
        },
        {
            label: language === 'mr' ? 'देयक' : language === 'hi' ? 'भुगतान' : 'Payment',
            status: 'pending',
        },
    ];

    const actionTiles = [
        {
            icon: '📄',
            iconBg: 'var(--primary-surface)',
            label: language === 'mr' ? 'माझा करार' : language === 'hi' ? 'मेरा अनुबंध' : 'My Contract',
            desc: language === 'mr' ? `${activeContracts.length} सक्रिय` : language === 'hi' ? `${activeContracts.length} सक्रिय` : `${activeContracts.length} active`,
            onClick: () => { },
        },
        {
            icon: '🌾',
            iconBg: 'var(--success-surface)',
            label: language === 'mr' ? 'माझे पीक' : language === 'hi' ? 'मेरी फसल' : 'My Crop',
            desc: language === 'mr' ? 'स्थिती पहा' : language === 'hi' ? 'स्थिति देखें' : 'View status',
            onClick: () => { },
        },
        {
            icon: '💰',
            iconBg: 'var(--warning-surface)',
            label: language === 'mr' ? 'कर्ज' : language === 'hi' ? 'ऋण' : 'Loan',
            desc: language === 'mr' ? `${loans.length} अर्ज` : language === 'hi' ? `${loans.length} आवेदन` : `${loans.length} applications`,
            onClick: () => { },
        },
        {
            icon: '📦',
            iconBg: 'var(--info-surface)',
            label: language === 'mr' ? 'वितरण' : language === 'hi' ? 'डिलीवरी' : 'Delivery',
            desc: language === 'mr' ? 'पुढील शेड्यूल' : language === 'hi' ? 'अगला शेड्यूल' : 'Next schedule',
            onClick: () => { },
        },
    ];

    const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
    const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

    if (loading) {
        return (
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: 'calc(100vh - 64px)', background: 'var(--bg-main)',
            }}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        border: '3px solid var(--border)', borderTopColor: 'var(--primary)',
                    }}
                />
            </div>
        );
    }

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            background: 'var(--bg-main)',
            padding: '1.5rem',
            maxWidth: '600px',
            margin: '0 auto',
        }}>
            <motion.div variants={stagger} initial="hidden" animate="show">
                {/* ── Greeting ── */}
                <motion.div variants={fadeUp} style={{ marginBottom: '0.5rem' }}>
                    <h1 style={{
                        fontSize: 'clamp(1.5rem, 4vw, 1.85rem)',
                        fontWeight: 700,
                        color: 'var(--text-main)',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.3,
                    }}>
                        {getGreeting()}
                    </h1>
                </motion.div>

                {/* ── Earnings Card ── */}
                <motion.div variants={fadeUp} style={{
                    background: 'var(--primary)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.75rem',
                    marginBottom: '1.5rem',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                }}>
                    <div style={{
                        position: 'absolute', top: '-30px', right: '-20px',
                        width: '120px', height: '120px', borderRadius: '50%',
                        background: 'rgba(255,255,255,0.06)',
                    }} />
                    <div style={{
                        position: 'absolute', bottom: '-20px', right: '40px',
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: 'rgba(255,255,255,0.04)',
                    }} />

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '0.4rem',
                            fontSize: '0.78rem', fontWeight: 600, opacity: 0.7,
                            textTransform: 'uppercase', letterSpacing: '0.06em',
                            marginBottom: '0.75rem',
                        }}>
                            <IndianRupee size={14} />
                            {language === 'mr' ? 'अपेक्षित उत्पन्न' : language === 'hi' ? 'अपेक्षित आय' : 'Expected Earnings'}
                        </div>
                        <div style={{
                            fontSize: '2.5rem',
                            fontWeight: 800,
                            letterSpacing: '-0.03em',
                            lineHeight: 1,
                            marginBottom: '0.75rem',
                        }}>
                            ₹{totalEarnings.toLocaleString('en-IN') || '0'}
                        </div>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '0.4rem',
                            fontSize: '0.82rem', opacity: 0.7,
                        }}>
                            <TrendingUp size={14} />
                            {language === 'mr' ? `${activeContracts.length} सक्रिय करार` : language === 'hi' ? `${activeContracts.length} सक्रिय अनुबंध` : `${activeContracts.length} active contracts`}
                        </div>
                    </div>
                </motion.div>

                {/* ── Action Tiles ── */}
                <motion.div variants={fadeUp} style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.75rem',
                    marginBottom: '1.5rem',
                }}>
                    {actionTiles.map((tile, i) => (
                        <button
                            key={i}
                            onClick={tile.onClick}
                            className="action-tile"
                            style={{
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                gap: '0.75rem',
                                padding: '1.25rem',
                                minHeight: '100px',
                            }}
                        >
                            <div className="action-tile-icon" style={{ background: tile.iconBg }}>
                                <span style={{ fontSize: '1.5rem' }}>{tile.icon}</span>
                            </div>
                            <div>
                                <div className="action-tile-label" style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                    {tile.label}
                                    <ArrowRight size={16} className="action-tile-arrow" style={{ display: 'inline' }} />
                                </div>
                                <div className="action-tile-desc">{tile.desc}</div>
                            </div>
                        </button>
                    ))}
                </motion.div>

                {/* ── Trust Timeline ── */}
                <motion.div variants={fadeUp} style={{
                    background: 'var(--bg-card)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                    border: '1px solid var(--border-light)',
                    marginBottom: '1.5rem',
                    boxShadow: 'var(--shadow-xs)',
                }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        marginBottom: '1.25rem',
                    }}>
                        <span style={{
                            fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)',
                        }}>
                            {language === 'mr' ? 'करार प्रगती' : language === 'hi' ? 'अनुबंध प्रगति' : 'Contract Progress'}
                        </span>
                        <span className="trust-badge">
                            <CheckCircle size={12} />
                            {language === 'mr' ? 'सत्यापित' : language === 'hi' ? 'सत्यापित' : 'Verified'}
                        </span>
                    </div>

                    <div className="trust-timeline">
                        {timelineSteps.map((step, i) => (
                            <div key={i} className="trust-timeline-step">
                                {i < timelineSteps.length - 1 && (
                                    <div className={`trust-timeline-connector ${step.status === 'completed' ? 'completed' : ''}`} />
                                )}
                                <div className={`trust-timeline-dot ${step.status}`}>
                                    {step.status === 'completed' ? <CheckCircle size={16} /> :
                                        step.status === 'active' ? <Clock size={16} /> :
                                            <Circle size={14} />}
                                </div>
                                <span className="trust-timeline-label">{step.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* ── Contracts List (simplified) ── */}
                {activeContracts.length > 0 && (
                    <motion.div variants={fadeUp} style={{ marginBottom: '1.5rem' }}>
                        <h2 style={{
                            fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)',
                            marginBottom: '0.75rem',
                        }}>
                            {language === 'mr' ? 'सक्रिय करार' : language === 'hi' ? 'सक्रिय अनुबंध' : 'Active Contracts'}
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {activeContracts.map(contract => (
                                <div key={contract.id} style={{
                                    padding: '1.25rem',
                                    background: 'var(--bg-card)',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--border-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    boxShadow: 'var(--shadow-xs)',
                                }}>
                                    <div style={{
                                        width: '44px', height: '44px', borderRadius: '12px',
                                        background: 'var(--success-surface)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        <Wheat size={22} color="var(--success)" />
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{
                                            fontSize: '0.95rem', fontWeight: 600,
                                            color: 'var(--text-main)', marginBottom: '0.15rem',
                                        }}>
                                            {contract.crop_type || 'Crop Contract'}
                                        </div>
                                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                            {contract.quantity} {contract.unit || 'quintal'} · ₹{contract.price_per_unit}/unit
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                        <span className={`status-tag ${contract.status === 'active' || contract.status === 'signed' ? 'status-active' : 'status-pending'}`}>
                                            {contract.status === 'active' || contract.status === 'signed'
                                                ? (language === 'mr' ? 'सक्रिय' : language === 'hi' ? 'सक्रिय' : 'Active')
                                                : (language === 'mr' ? 'प्रलंबित' : language === 'hi' ? 'लंबित' : 'Pending')
                                            }
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* ── Market Insight Card ── */}
                <motion.div variants={fadeUp} style={{
                    background: 'var(--bg-card)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                    border: '1px solid var(--border-light)',
                    boxShadow: 'var(--shadow-xs)',
                }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        marginBottom: '1rem',
                    }}>
                        <BarChart3 size={18} color="var(--secondary)" />
                        <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)' }}>
                            {language === 'mr' ? 'बाजार अंदाज' : language === 'hi' ? 'बाजार अंतर्दृष्टि' : 'Market Insights'}
                        </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {[
                            {
                                crop: language === 'mr' ? 'सोयाबीन' : language === 'hi' ? 'सोयाबीन' : 'Soybean',
                                price: '₹4,850/q',
                                trend: '+2.3%',
                                up: true,
                            },
                            {
                                crop: language === 'mr' ? 'गहू' : language === 'hi' ? 'गेहूं' : 'Wheat',
                                price: '₹2,275/q',
                                trend: '+0.8%',
                                up: true,
                            },
                            {
                                crop: language === 'mr' ? 'कापूस' : language === 'hi' ? 'कपास' : 'Cotton',
                                price: '₹6,620/q',
                                trend: '-1.2%',
                                up: false,
                            },
                        ].map((item, i) => (
                            <div key={i} style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                padding: '0.65rem 0',
                                borderBottom: i < 2 ? '1px solid var(--border-light)' : 'none',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                    <Leaf size={16} color="var(--success)" />
                                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.crop}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.price}</span>
                                    <span style={{
                                        fontSize: '0.78rem', fontWeight: 700,
                                        color: item.up ? 'var(--success)' : 'var(--error)',
                                    }}>
                                        {item.trend}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default FarmerDashboard;
