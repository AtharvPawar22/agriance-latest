import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from '../../contexts/LanguageContext';
import { motion } from 'framer-motion';
import {
    Shield, FileText, TrendingUp, AlertTriangle, CheckCircle,
    Clock, XCircle, Lock, IndianRupee, BarChart3, Users,
    ChevronDown, Eye, ArrowRight, Activity, Landmark
} from 'lucide-react';
import { bankService } from '../../services/database';

const BankDashboard = () => {
    const { user } = useAuth();
    const { language } = useTranslation();
    const [loading, setLoading] = useState(true);
    const [loanApplications, setLoanApplications] = useState([]);
    const [activeTab, setActiveTab] = useState('applications');
    const [selectedApp, setSelectedApp] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                const res = await bankService.getLoanApplications?.();
                setLoanApplications(res?.data || []);
            } catch (err) {
                console.error('Error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        const timeout = setTimeout(() => setLoading(false), 3000);
        return () => clearTimeout(timeout);
    }, [user]);

    const handleApprove = async (id) => {
        try {
            await bankService.approveLoan?.(id);
            setLoanApplications(prev => prev.map(a => a.id === id ? { ...a, status: 'approved' } : a));
            setSelectedApp(null);
        } catch (err) { console.error(err); }
    };

    const handleReject = async (id) => {
        try {
            await bankService.rejectLoan?.(id);
            setLoanApplications(prev => prev.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
            setSelectedApp(null);
        } catch (err) { console.error(err); }
    };

    const pending = loanApplications.filter(a => a.status === 'pending');
    const approved = loanApplications.filter(a => a.status === 'approved');
    const totalExposure = approved.reduce((s, a) => s + (a.amount || 0), 0);

    const stats = [
        {
            icon: <Clock size={20} />,
            iconBg: 'var(--warning-surface)',
            iconColor: 'var(--warning)',
            value: pending.length,
            label: language === 'mr' ? 'प्रलंबित अर्ज' : language === 'hi' ? 'लंबित आवेदन' : 'Pending Applications',
        },
        {
            icon: <CheckCircle size={20} />,
            iconBg: 'var(--success-surface)',
            iconColor: 'var(--success)',
            value: approved.length,
            label: language === 'mr' ? 'मंजूर कर्ज' : language === 'hi' ? 'स्वीकृत ऋण' : 'Approved Loans',
        },
        {
            icon: <IndianRupee size={20} />,
            iconBg: 'var(--primary-surface)',
            iconColor: 'var(--primary)',
            value: `₹${(totalExposure / 100000).toFixed(1)}L`,
            label: language === 'mr' ? 'एकूण एक्सपोजर' : language === 'hi' ? 'कुल एक्सपोजर' : 'Total Exposure',
        },
        {
            icon: <Shield size={20} />,
            iconBg: 'var(--info-surface)',
            iconColor: 'var(--info)',
            value: loanApplications.length,
            label: language === 'mr' ? 'एकूण अर्ज' : language === 'hi' ? 'कुल आवेदन' : 'Total Applications',
        },
    ];

    const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

    const getRiskColor = (score) => {
        if (!score) return 'var(--text-faint)';
        if (score >= 70) return 'var(--success)';
        if (score >= 40) return 'var(--warning)';
        return 'var(--error)';
    };

    const getRiskLabel = (score) => {
        if (!score) return language === 'mr' ? 'अज्ञात' : language === 'hi' ? 'अज्ञात' : 'N/A';
        if (score >= 70) return language === 'mr' ? 'कमी' : language === 'hi' ? 'कम' : 'Low';
        if (score >= 40) return language === 'mr' ? 'मध्यम' : language === 'hi' ? 'मध्यम' : 'Medium';
        return language === 'mr' ? 'उच्च' : language === 'hi' ? 'उच्च' : 'High';
    };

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
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', background: 'var(--bg-main)', minHeight: 'calc(100vh - 64px)' }}>
            {/* Header Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                        padding: '0.3rem 0.7rem', background: 'var(--primary-surface)',
                        borderRadius: 'var(--radius-full)', fontSize: '0.72rem', fontWeight: 700,
                        color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.04em',
                        marginBottom: '0.5rem', border: '1px solid rgba(15,61,46,0.08)',
                    }}>
                        <Landmark size={12} /> {language === 'mr' ? 'बँकर टर्मिनल' : language === 'hi' ? 'बैंकर टर्मिनल' : "Banker's Terminal"}
                    </div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                        {language === 'mr' ? 'कर्ज व्यवस्थापन' : language === 'hi' ? 'ऋण प्रबंधन' : 'Loan Management'}
                    </h1>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="trust-badge">
                        <Lock size={12} /> AES-256
                    </span>
                    <span className="trust-badge">
                        <Shield size={12} /> {language === 'mr' ? 'सत्यापित' : language === 'hi' ? 'सत्यापित' : 'Verified'}
                    </span>
                </div>
            </div>

            {/* Stats */}
            <motion.div
                initial="hidden" animate="show"
                variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}
            >
                {stats.map((stat, i) => (
                    <motion.div key={i} variants={fadeUp} className="stat-card">
                        <div className="stat-card-icon" style={{ background: stat.iconBg, color: stat.iconColor }}>{stat.icon}</div>
                        <div className="stat-card-value">{stat.value}</div>
                        <div className="stat-card-label">{stat.label}</div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Tab Nav */}
            <div style={{
                display: 'flex', gap: '0.25rem', marginBottom: '1.5rem',
                background: 'var(--bg-subtle)', padding: '4px', borderRadius: 'var(--radius-sm)',
                width: 'fit-content',
            }}>
                {[
                    { id: 'applications', label: language === 'mr' ? 'अर्ज' : language === 'hi' ? 'आवेदन' : 'Applications' },
                    { id: 'portfolio', label: language === 'mr' ? 'पोर्टफोलिओ' : language === 'hi' ? 'पोर्टफोलियो' : 'Portfolio' },
                    { id: 'analytics', label: language === 'mr' ? 'विश्लेषण' : language === 'hi' ? 'विश्लेषण' : 'Analytics' },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            padding: '0.55rem 1.25rem', borderRadius: '6px', border: 'none',
                            background: activeTab === tab.id ? 'var(--bg-card)' : 'transparent',
                            color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
                            fontWeight: activeTab === tab.id ? 700 : 500, fontSize: '0.88rem',
                            cursor: 'pointer', boxShadow: activeTab === tab.id ? 'var(--shadow-xs)' : 'none',
                            transition: 'var(--transition-fast)',
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* ── Applications Tab ── */}
            {activeTab === 'applications' && (
                <div style={{ display: 'grid', gridTemplateColumns: selectedApp ? '1fr 380px' : '1fr', gap: '1.5rem' }}>
                    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
                            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                                {language === 'mr' ? 'कर्ज अर्ज' : language === 'hi' ? 'ऋण आवेदन' : 'Loan Applications'}
                            </span>
                        </div>
                        {loanApplications.length === 0 ? (
                            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                <FileText size={32} color="var(--text-faint)" style={{ marginBottom: '0.75rem' }} />
                                <p>{language === 'mr' ? 'अर्ज नाहीत' : language === 'hi' ? 'कोई आवेदन नहीं' : 'No applications yet'}</p>
                            </div>
                        ) : (
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>{language === 'mr' ? 'अर्जदार' : language === 'hi' ? 'आवेदक' : 'Applicant'}</th>
                                        <th>{language === 'mr' ? 'रक्कम' : language === 'hi' ? 'राशि' : 'Amount'}</th>
                                        <th>{language === 'mr' ? 'जोखीम' : language === 'hi' ? 'जोखिम' : 'Risk'}</th>
                                        <th>{language === 'mr' ? 'स्थिती' : language === 'hi' ? 'स्थिति' : 'Status'}</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loanApplications.map(app => (
                                        <tr key={app.id}
                                            style={{
                                                cursor: 'pointer',
                                                background: selectedApp?.id === app.id ? 'var(--primary-surface)' : 'transparent',
                                            }}
                                            onClick={() => setSelectedApp(app)}
                                        >
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                                    <div style={{
                                                        width: '32px', height: '32px', borderRadius: '8px',
                                                        background: 'var(--primary-surface)', color: 'var(--primary)',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        fontWeight: 700, fontSize: '0.82rem',
                                                    }}>
                                                        {(app.applicant_name || app.farmer_name || 'A').charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{app.applicant_name || app.farmer_name || 'Applicant'}</div>
                                                        <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>{app.applicant_type || 'Farmer'}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ fontWeight: 700 }}>₹{(app.amount || 0).toLocaleString('en-IN')}</td>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                                    <div style={{
                                                        width: '8px', height: '8px', borderRadius: '50%',
                                                        background: getRiskColor(app.risk_score),
                                                    }} />
                                                    <span style={{
                                                        fontSize: '0.82rem', fontWeight: 600,
                                                        color: getRiskColor(app.risk_score),
                                                    }}>
                                                        {getRiskLabel(app.risk_score)}
                                                    </span>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`status-tag ${app.status === 'approved' ? 'status-active' :
                                                    app.status === 'rejected' ? 'status-risk' :
                                                        'status-pending'
                                                    }`}>
                                                    {app.status === 'approved'
                                                        ? (language === 'mr' ? 'मंजूर' : language === 'hi' ? 'स्वीकृत' : 'Approved')
                                                        : app.status === 'rejected'
                                                            ? (language === 'mr' ? 'नाकारले' : language === 'hi' ? 'अस्वीकृत' : 'Rejected')
                                                            : (language === 'mr' ? 'प्रलंबित' : language === 'hi' ? 'लंबित' : 'Pending')
                                                    }
                                                </span>
                                            </td>
                                            <td>
                                                <button className="btn btn-ghost btn-sm" style={{ color: 'var(--primary)' }}>
                                                    <Eye size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>

                    {/* Detail Panel */}
                    {selectedApp && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="card"
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.15rem' }}>
                                        {selectedApp.applicant_name || selectedApp.farmer_name || 'Applicant'}
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>
                                        {selectedApp.applicant_type || 'Farmer'} · #{selectedApp.id?.slice(-6)}
                                    </div>
                                </div>
                                <button onClick={() => setSelectedApp(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                    <XCircle size={20} />
                                </button>
                            </div>

                            {/* Amount */}
                            <div style={{
                                padding: '1.25rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)',
                                marginBottom: '1.25rem', textAlign: 'center',
                            }}>
                                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                                    {language === 'mr' ? 'विनंती केलेली रक्कम' : language === 'hi' ? 'अनुरोधित राशि' : 'Requested Amount'}
                                </div>
                                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                                    ₹{(selectedApp.amount || 0).toLocaleString('en-IN')}
                                </div>
                            </div>

                            {/* Risk Score */}
                            <div style={{
                                padding: '1rem', borderRadius: 'var(--radius-sm)',
                                border: `1.5px solid ${getRiskColor(selectedApp.risk_score)}20`,
                                background: `${getRiskColor(selectedApp.risk_score)}08`,
                                marginBottom: '1.25rem',
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                                        {language === 'mr' ? 'जोखीम स्कोर' : language === 'hi' ? 'जोखिम स्कोर' : 'Risk Score'}
                                    </span>
                                    <span style={{
                                        fontSize: '1.25rem', fontWeight: 800,
                                        color: getRiskColor(selectedApp.risk_score),
                                    }}>
                                        {selectedApp.risk_score || '—'}/100
                                    </span>
                                </div>
                            </div>

                            {/* Details */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
                                {[
                                    { label: language === 'mr' ? 'उद्देश' : language === 'hi' ? 'उद्देश्य' : 'Purpose', value: selectedApp.purpose || 'Agricultural' },
                                    { label: language === 'mr' ? 'कालावधी' : language === 'hi' ? 'अवधि' : 'Duration', value: selectedApp.duration || '12 months' },
                                    { label: language === 'mr' ? 'तारण' : language === 'hi' ? 'संपार्श्विक' : 'Collateral', value: selectedApp.collateral || 'Contract-backed' },
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.6rem', borderBottom: '1px solid var(--border-light)' }}>
                                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{item.label}</span>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.value}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Document Badge */}
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: '0.5rem',
                                padding: '0.65rem 0.85rem', background: 'var(--primary-surface)',
                                borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem',
                                border: '1px solid rgba(15,61,46,0.08)',
                            }}>
                                <Lock size={14} color="var(--primary)" />
                                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--primary)' }}>
                                    {language === 'mr' ? 'दस्तऐवज AES-256 ने एन्क्रिप्टेड' : language === 'hi' ? 'दस्तावेज़ AES-256 से एन्क्रिप्टेड' : 'Documents encrypted with AES-256'}
                                </span>
                            </div>

                            {/* Actions */}
                            {selectedApp.status === 'pending' && (
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    <button
                                        onClick={() => handleApprove(selectedApp.id)}
                                        className="btn btn-primary"
                                        style={{ flex: 1 }}
                                    >
                                        <CheckCircle size={16} /> {language === 'mr' ? 'मंजूर' : language === 'hi' ? 'स्वीकृत' : 'Approve'}
                                    </button>
                                    <button
                                        onClick={() => handleReject(selectedApp.id)}
                                        className="btn btn-secondary"
                                        style={{ flex: 1, color: 'var(--error)', borderColor: 'var(--error)' }}
                                    >
                                        <XCircle size={16} /> {language === 'mr' ? 'नाकारा' : language === 'hi' ? 'अस्वीकार' : 'Reject'}
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </div>
            )}

            {/* ── Portfolio Tab ── */}
            {activeTab === 'portfolio' && (
                <div>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                        {language === 'mr' ? 'कर्ज पोर्टफोलिओ' : language === 'hi' ? 'ऋण पोर्टफोलियो' : 'Loan Portfolio'}
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        {[
                            {
                                label: language === 'mr' ? 'एकूण वितरित' : language === 'hi' ? 'कुल वितरित' : 'Total Disbursed',
                                value: `₹${(totalExposure / 100000).toFixed(1)}L`,
                                color: 'var(--primary)',
                            },
                            {
                                label: language === 'mr' ? 'वसुली दर' : language === 'hi' ? 'वसूली दर' : 'Recovery Rate',
                                value: '96.5%',
                                color: 'var(--success)',
                            },
                            {
                                label: language === 'mr' ? 'NPA' : language === 'hi' ? 'NPA' : 'NPA',
                                value: '2.1%',
                                color: 'var(--error)',
                            },
                        ].map((p, i) => (
                            <div key={i} className="stat-card" style={{ alignItems: 'center', textAlign: 'center' }}>
                                <div className="stat-card-value" style={{ color: p.color }}>{p.value}</div>
                                <div className="stat-card-label">{p.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Repayment visualization */}
                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                            <Activity size={16} color="var(--primary)" />
                            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                                {language === 'mr' ? 'परतफेड कामगिरी' : language === 'hi' ? 'चुकौती प्रदर्शन' : 'Repayment Performance'}
                            </span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4px', marginBottom: '0.75rem' }}>
                            {Array.from({ length: 12 }).map((_, i) => (
                                <div key={i} style={{
                                    height: '28px',
                                    borderRadius: '4px',
                                    background: i < 9 ? 'var(--success)' : i < 11 ? 'var(--warning)' : 'var(--error)',
                                    opacity: i < 9 ? 0.2 + (i * 0.08) : 1,
                                }} />
                            ))}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                            <span>Jan</span>
                            <span>Dec</span>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Analytics Tab ── */}
            {activeTab === 'analytics' && (
                <div>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                        {language === 'mr' ? 'विश्लेषण' : language === 'hi' ? 'विश्लेषण' : 'Analytics'}
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        {/* Risk Distribution */}
                        <div className="card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                                <AlertTriangle size={16} color="var(--warning)" />
                                <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                                    {language === 'mr' ? 'जोखीम वितरण' : language === 'hi' ? 'जोखिम वितरण' : 'Risk Distribution'}
                                </span>
                            </div>
                            {[
                                { label: language === 'mr' ? 'कमी जोखीम (70+)' : language === 'hi' ? 'कम जोखिम (70+)' : 'Low Risk (70+)', pct: 62, color: 'var(--success)' },
                                { label: language === 'mr' ? 'मध्यम (40-69)' : language === 'hi' ? 'मध्यम (40-69)' : 'Medium (40-69)', pct: 28, color: 'var(--warning)' },
                                { label: language === 'mr' ? 'उच्च (<40)' : language === 'hi' ? 'उच्च (<40)' : 'High (<40)', pct: 10, color: 'var(--error)' },
                            ].map((r, i) => (
                                <div key={i} style={{ marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{r.label}</span>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: r.color }}>{r.pct}%</span>
                                    </div>
                                    <div style={{ height: '6px', background: 'var(--bg-subtle)', borderRadius: '4px', overflow: 'hidden' }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${r.pct}%` }}
                                            transition={{ duration: 0.8, delay: i * 0.15 }}
                                            style={{ height: '100%', background: r.color, borderRadius: '4px' }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Sector Breakdown */}
                        <div className="card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                                <BarChart3 size={16} color="var(--primary)" />
                                <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                                    {language === 'mr' ? 'पीक प्रकारानुसार' : language === 'hi' ? 'फसल प्रकार अनुसार' : 'By Crop Type'}
                                </span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                {[
                                    { crop: language === 'mr' ? 'सोयाबीन' : language === 'hi' ? 'सोयाबीन' : 'Soybean', pct: 38 },
                                    { crop: language === 'mr' ? 'कापूस' : language === 'hi' ? 'कपास' : 'Cotton', pct: 26 },
                                    { crop: language === 'mr' ? 'गहू' : language === 'hi' ? 'गेहूं' : 'Wheat', pct: 22 },
                                    { crop: language === 'mr' ? 'इतर' : language === 'hi' ? 'अन्य' : 'Other', pct: 14 },
                                ].map((s, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <span style={{ width: '75px', fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{s.crop}</span>
                                        <div style={{ flex: 1, height: '8px', background: 'var(--bg-subtle)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${s.pct}%` }}
                                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                                style={{ height: '100%', background: 'var(--primary)', borderRadius: '4px', opacity: 0.7 + (i * 0.1) }}
                                            />
                                        </div>
                                        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-main)', width: '35px', textAlign: 'right' }}>{s.pct}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Compliance Log */}
                        <div className="card" style={{ gridColumn: '1 / -1' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                                <Shield size={16} color="var(--info)" />
                                <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                                    {language === 'mr' ? 'अनुपालन लॉग' : language === 'hi' ? 'अनुपालन लॉग' : 'Compliance Log'}
                                </span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                {[
                                    { time: '14:32', event: language === 'mr' ? 'KYC दस्तऐवज सत्यापित — अर्जदार #4821' : language === 'hi' ? 'KYC दस्तावेज़ सत्यापित — आवेदक #4821' : 'KYC documents verified — Applicant #4821', status: 'success' },
                                    { time: '13:15', event: language === 'mr' ? 'कर्ज मंजूर — ₹2,50,000 — शेतकरी #3912' : language === 'hi' ? 'ऋण स्वीकृत — ₹2,50,000 — किसान #3912' : 'Loan approved — ₹2,50,000 — Farmer #3912', status: 'success' },
                                    { time: '11:48', event: language === 'mr' ? 'जोखीम पुनर्मूल्यांकन ट्रिगर — पोर्टफोलिओ #A' : language === 'hi' ? 'जोखिम पुनर्मूल्यांकन ट्रिगर — पोर्टफोलियो #A' : 'Risk reassessment triggered — Portfolio #A', status: 'warning' },
                                    { time: '10:22', event: language === 'mr' ? 'अर्ज नाकारला — अपूर्ण दस्तऐवज' : language === 'hi' ? 'आवेदन अस्वीकृत — अपूर्ण दस्तावेज़' : 'Application rejected — Incomplete documents', status: 'info' },
                                ].map((log, i) => (
                                    <div key={i} style={{
                                        display: 'flex', alignItems: 'center', gap: '0.85rem',
                                        padding: '0.65rem 0', borderBottom: i < 3 ? '1px solid var(--border-light)' : 'none',
                                    }}>
                                        <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: 'var(--text-faint)', minWidth: '45px' }}>{log.time}</span>
                                        <div style={{
                                            width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0,
                                            background: log.status === 'success' ? 'var(--success)' : log.status === 'warning' ? 'var(--warning)' : 'var(--info)',
                                        }} />
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{log.event}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @media (max-width: 768px) {
                    div[style*="grid-template-columns: repeat(4"] { grid-template-columns: 1fr 1fr !important; }
                    div[style*="grid-template-columns: 1fr 380px"] { grid-template-columns: 1fr !important; }
                    div[style*="grid-template-columns: 1fr 1fr 1fr"] { grid-template-columns: 1fr !important; }
                    div[style*="grid-template-columns: 1fr 1fr"][style*="gap: 1.5rem"] { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default BankDashboard;
