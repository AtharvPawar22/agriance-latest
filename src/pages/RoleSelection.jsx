import React from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Wheat, Building2, ChevronRight, Landmark, ArrowRight, Shield } from 'lucide-react';

const RoleSelection = () => {
    const { t, language } = useTranslation();
    const navigate = useNavigate();

    const roles = [
        {
            id: 'farmer',
            emoji: '👨‍🌾',
            title: t('roles.farmer'),
            description: t('roles.farmer_desc'),
            icon: <Wheat size={32} />,
            color: '#0F3D2E',
            bgAccent: 'rgba(15, 61, 46, 0.06)',
            borderAccent: 'rgba(15, 61, 46, 0.15)',
            path: '/farmer/register',
            features: language === 'mr'
                ? ['हमीभाव', 'सुलभ कर्ज', 'थेट देयक']
                : language === 'hi'
                    ? ['गारंटीड मूल्य', 'आसान ऋण', 'सीधा भुगतान']
                    : ['Guaranteed prices', 'Easy loans', 'Direct payments'],
        },
        {
            id: 'business',
            emoji: '🏢',
            title: t('roles.business'),
            description: t('roles.business_desc'),
            icon: <Building2 size={32} />,
            color: '#C26E3D',
            bgAccent: 'rgba(194, 110, 61, 0.06)',
            borderAccent: 'rgba(194, 110, 61, 0.15)',
            path: '/business/register',
            features: language === 'mr'
                ? ['थेट शेतकरी', 'पुरवठा सुरक्षा', 'गुणवत्ता नियंत्रण']
                : language === 'hi'
                    ? ['सीधा किसान', 'आपूर्ति सुरक्षा', 'गुणवत्ता नियंत्रण']
                    : ['Direct sourcing', 'Supply security', 'Quality controls'],
        },
        {
            id: 'bank',
            emoji: '🏦',
            title: t('roles.bank') || 'Partner Bank / NBFC',
            description: t('roles.bank_desc') || 'Evaluate and approve agricultural loans using verified platform data',
            icon: <Landmark size={32} />,
            color: '#4A7B9D',
            bgAccent: 'rgba(74, 123, 157, 0.06)',
            borderAccent: 'rgba(74, 123, 157, 0.15)',
            path: '/bank/register',
            features: language === 'mr'
                ? ['सत्यापित डेटा', 'कमी जोखीम', 'करार तारण']
                : language === 'hi'
                    ? ['सत्यापित डेटा', 'कम जोखिम', 'अनुबंध संपार्श्विक']
                    : ['Verified data', 'Lower risk', 'Contract collateral'],
        },
    ];

    const stagger = {
        hidden: {},
        show: { transition: { staggerChildren: 0.12 } },
    };

    const cardAnim = {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
    };

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '3rem 1.5rem',
            background: 'var(--bg-main)',
        }}>
            <div style={{ maxWidth: '1000px', width: '100%' }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.35rem 0.85rem',
                        background: 'var(--primary-surface)',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: 'var(--primary)',
                        marginBottom: '1.25rem',
                        border: '1px solid rgba(15,61,46,0.08)',
                    }}>
                        <Shield size={13} />
                        {language === 'mr' ? 'सुरक्षित प्रवेश' : language === 'hi' ? 'सुरक्षित प्रवेश' : 'Secure Onboarding'}
                    </div>

                    <h1 className="text-display" style={{
                        fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                        marginBottom: '0.75rem',
                    }}>
                        {t('roles.title')}
                    </h1>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '1.05rem',
                        maxWidth: '480px',
                        margin: '0 auto',
                    }}>
                        {language === 'mr'
                            ? 'तुमची भूमिका निवडा आणि अनुकूल अनुभव मिळवा.'
                            : language === 'hi'
                                ? 'अपनी भूमिका चुनें और अनुकूलित अनुभव पाएं।'
                                : 'Choose your role and get a tailored experience.'
                        }
                    </p>
                </motion.div>

                {/* Role Cards */}
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="show"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1.5rem',
                    }}
                >
                    {roles.map((role) => (
                        <motion.div
                            key={role.id}
                            variants={cardAnim}
                            whileHover={{ y: -4 }}
                            onClick={() => navigate(role.path)}
                            style={{
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                padding: '2.25rem 2rem',
                                borderRadius: 'var(--radius-lg)',
                                border: `1.5px solid ${role.borderAccent}`,
                                background: 'var(--bg-card)',
                                boxShadow: 'var(--shadow-sm)',
                                transition: 'var(--transition)',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            {/* Decorative top bar */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '3px',
                                background: role.color,
                                opacity: 0.7,
                            }} />

                            {/* Emoji + Icon */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                marginBottom: '1.5rem',
                            }}>
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    borderRadius: '16px',
                                    background: role.bgAccent,
                                    color: role.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.8rem',
                                }}>
                                    {role.emoji}
                                </div>
                            </div>

                            <h2 style={{
                                fontSize: '1.4rem',
                                fontWeight: 700,
                                marginBottom: '0.6rem',
                                color: 'var(--text-main)',
                            }}>
                                {role.title}
                            </h2>

                            <p style={{
                                color: 'var(--text-muted)',
                                marginBottom: '1.5rem',
                                flex: 1,
                                fontSize: '0.92rem',
                                lineHeight: 1.6,
                            }}>
                                {role.description}
                            </p>

                            {/* Feature pills */}
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.4rem',
                                marginBottom: '1.75rem',
                            }}>
                                {role.features.map((f, i) => (
                                    <span key={i} style={{
                                        padding: '0.3rem 0.7rem',
                                        borderRadius: 'var(--radius-full)',
                                        background: role.bgAccent,
                                        color: role.color,
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                    }}>
                                        {f}
                                    </span>
                                ))}
                            </div>

                            {/* CTA */}
                            <button style={{
                                width: '100%',
                                padding: '0.85rem',
                                borderRadius: 'var(--radius-sm)',
                                border: 'none',
                                background: role.color,
                                color: 'white',
                                fontWeight: 700,
                                fontSize: '0.95rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                cursor: 'pointer',
                                transition: 'var(--transition)',
                            }}>
                                {t('roles.cta')}
                                <ArrowRight size={18} />
                            </button>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default RoleSelection;
