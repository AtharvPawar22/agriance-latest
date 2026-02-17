import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from '../../contexts/LanguageContext';
import { motion } from 'framer-motion';
import {
    Users, FileText, TrendingUp, ShieldCheck, Package, BarChart3,
    Search, Filter, Plus, ArrowRight, MapPin, Star, CheckCircle,
    AlertTriangle, Clock, ChevronDown, X, Wheat, IndianRupee,
    Activity, Zap
} from 'lucide-react';
import { businessService } from '../../services/database';
import ContractFlow from './ContractFlow';
import LoanApplicationFlow from '../../components/LoanApplicationFlow';

const BusinessDashboard = () => {
    const { user } = useAuth();
    const { language } = useTranslation();
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [farmers, setFarmers] = useState([]);
    const [contracts, setContracts] = useState([]);
    const [profile, setProfile] = useState(null);
    const [showContract, setShowContract] = useState(false);
    const [selectedFarmer, setSelectedFarmer] = useState(null);
    const [showLoan, setShowLoan] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showPostModal, setShowPostModal] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                const promises = [
                    businessService.searchFarmers?.() || Promise.resolve({ data: [] }),
                    businessService.getBusinessContracts?.(user.id) || Promise.resolve({ data: [] }),
                    businessService.getBusinessProfile?.(user.id) || Promise.resolve({ data: null }),
                ];
                const [farmerRes, contractRes, profileRes] = await Promise.allSettled(promises);
                if (farmerRes.status === 'fulfilled') setFarmers(farmerRes.value?.data || []);
                if (contractRes.status === 'fulfilled') setContracts(contractRes.value?.data || []);
                if (profileRes.status === 'fulfilled') setProfile(profileRes.value?.data);
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        const timeout = setTimeout(() => setLoading(false), 3000);
        return () => clearTimeout(timeout);
    }, [user]);

    const activeContracts = contracts.filter(c => c.status === 'active' || c.status === 'signed');
    const pendingContracts = contracts.filter(c => c.status === 'pending');
    const totalValue = contracts.reduce((s, c) => s + (c.total_value || 0), 0);

    const sidebarItems = [
        { id: 'overview', icon: <BarChart3 size={18} />, label: language === 'mr' ? 'विहंगावलोकन' : language === 'hi' ? 'अवलोकन' : 'Overview' },
        { id: 'marketplace', icon: <Users size={18} />, label: language === 'mr' ? 'बाजार' : language === 'hi' ? 'बाजार' : 'Marketplace' },
        { id: 'contracts', icon: <FileText size={18} />, label: language === 'mr' ? 'करार' : language === 'hi' ? 'अनुबंध' : 'Contracts' },
        { id: 'financing', icon: <IndianRupee size={18} />, label: language === 'mr' ? 'वित्तपुरवठा' : language === 'hi' ? 'वित्तपोषण' : 'Financing' },
        { id: 'quality', icon: <ShieldCheck size={18} />, label: language === 'mr' ? 'गुणवत्ता' : language === 'hi' ? 'गुणवत्ता' : 'Quality' },
    ];

    const stats = [
        {
            icon: <FileText size={20} />,
            iconBg: 'var(--primary-surface)',
            iconColor: 'var(--primary)',
            value: activeContracts.length,
            label: language === 'mr' ? 'सक्रिय करार' : language === 'hi' ? 'सक्रिय अनुबंध' : 'Active Contracts',
        },
        {
            icon: <Users size={20} />,
            iconBg: 'var(--secondary-surface)',
            iconColor: 'var(--secondary)',
            value: farmers.length,
            label: language === 'mr' ? 'शेतकरी नेटवर्क' : language === 'hi' ? 'किसान नेटवर्क' : 'Farmer Network',
        },
        {
            icon: <IndianRupee size={20} />,
            iconBg: 'var(--success-surface)',
            iconColor: 'var(--success)',
            value: `₹${(totalValue / 100000).toFixed(1)}L`,
            label: language === 'mr' ? 'एकूण मूल्य' : language === 'hi' ? 'कुल मूल्य' : 'Total Value',
        },
        {
            icon: <Activity size={20} />,
            iconBg: 'var(--warning-surface)',
            iconColor: 'var(--warning)',
            value: pendingContracts.length,
            label: language === 'mr' ? 'प्रलंबित' : language === 'hi' ? 'लंबित' : 'Pending',
        },
    ];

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
        <div className="sidebar-layout">
            {/* ── Sidebar ── */}
            <aside className="sidebar">
                <div style={{ padding: '0 1.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>
                        {language === 'mr' ? 'व्यवसाय पोर्टल' : language === 'hi' ? 'व्यवसाय पोर्टल' : 'Business Portal'}
                    </div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                        {profile?.business_name || user?.email?.split('@')[0] || 'Business'}
                    </div>
                </div>

                <div className="section-divider" style={{ margin: '0 1.5rem 0.75rem' }} />

                {sidebarItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
                    >
                        {item.icon}
                        {item.label}
                    </button>
                ))}

                <div style={{ marginTop: 'auto', padding: '1.5rem' }}>
                    {/* Supply Confidence Score */}
                    <div style={{
                        padding: '1.25rem',
                        background: 'var(--primary-surface)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid rgba(15,61,46,0.08)',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.6rem' }}>
                            <Zap size={14} color="var(--primary)" />
                            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                {language === 'mr' ? 'पुरवठा विश्वास' : language === 'hi' ? 'आपूर्ति विश्वास' : 'Supply Confidence'}
                            </span>
                        </div>
                        <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1, marginBottom: '0.25rem' }}>
                            {activeContracts.length > 0 ? '87%' : '—'}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {language === 'mr' ? 'AI आधारित अंदाज' : language === 'hi' ? 'AI आधारित अनुमान' : 'AI-based prediction'}
                        </div>
                    </div>
                </div>
            </aside>

            {/* ── Main Content ── */}
            <main style={{ padding: '2rem', overflow: 'auto' }}>
                {/* ── Stats Row ── */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '1rem',
                        marginBottom: '2rem',
                    }}
                >
                    {stats.map((stat, i) => (
                        <motion.div key={i} variants={fadeUp} className="stat-card">
                            <div className="stat-card-icon" style={{ background: stat.iconBg, color: stat.iconColor }}>
                                {stat.icon}
                            </div>
                            <div className="stat-card-value">{stat.value}</div>
                            <div className="stat-card-label">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── Mobile Tab Switcher ── */}
                <div style={{
                    display: 'none',
                    overflowX: 'auto',
                    gap: '0.25rem',
                    marginBottom: '1.5rem',
                    background: 'var(--bg-subtle)',
                    padding: '4px',
                    borderRadius: 'var(--radius-sm)',
                }} className="mobile-tabs">
                    {sidebarItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            style={{
                                padding: '0.5rem 0.85rem',
                                borderRadius: '6px',
                                border: 'none',
                                background: activeTab === item.id ? 'var(--bg-card)' : 'transparent',
                                color: activeTab === item.id ? 'var(--primary)' : 'var(--text-muted)',
                                fontWeight: activeTab === item.id ? 700 : 500,
                                fontSize: '0.82rem',
                                whiteSpace: 'nowrap',
                                cursor: 'pointer',
                                boxShadow: activeTab === item.id ? 'var(--shadow-xs)' : 'none',
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* ── Overview Tab ── */}
                {(activeTab === 'overview') && (
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                                {language === 'mr' ? 'डॅशबोर्ड' : language === 'hi' ? 'डैशबोर्ड' : 'Dashboard'}
                            </h1>
                            <button onClick={() => setShowPostModal(true)} className="btn btn-primary btn-sm">
                                <Plus size={16} /> {language === 'mr' ? 'नवीन आवश्यकता' : language === 'hi' ? 'नई आवश्यकता' : 'Post Requirement'}
                            </button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '1.5rem' }}>
                            {/* Recent Contracts */}
                            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                                <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                                        {language === 'mr' ? 'अलीकडील करार' : language === 'hi' ? 'हाल के अनुबंध' : 'Recent Contracts'}
                                    </span>
                                    <button onClick={() => setActiveTab('contracts')} className="btn btn-ghost btn-sm" style={{ color: 'var(--primary)' }}>
                                        {language === 'mr' ? 'सर्व' : language === 'hi' ? 'सभी' : 'View All'}
                                    </button>
                                </div>
                                {contracts.length === 0 ? (
                                    <div style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                        <FileText size={32} color="var(--text-faint)" style={{ marginBottom: '0.75rem' }} />
                                        <p style={{ fontSize: '0.9rem' }}>
                                            {language === 'mr' ? 'अद्याप करार नाहीत' : language === 'hi' ? 'अभी तक कोई अनुबंध नहीं' : 'No contracts yet'}
                                        </p>
                                    </div>
                                ) : (
                                    <table className="data-table">
                                        <thead>
                                            <tr>
                                                <th>{language === 'mr' ? 'पीक' : language === 'hi' ? 'फसल' : 'Crop'}</th>
                                                <th>{language === 'mr' ? 'शेतकरी' : language === 'hi' ? 'किसान' : 'Farmer'}</th>
                                                <th>{language === 'mr' ? 'मूल्य' : language === 'hi' ? 'मूल्य' : 'Value'}</th>
                                                <th>{language === 'mr' ? 'स्थिती' : language === 'hi' ? 'स्थिति' : 'Status'}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {contracts.slice(0, 5).map(c => (
                                                <tr key={c.id}>
                                                    <td style={{ fontWeight: 600 }}>{c.crop_type || 'Crop'}</td>
                                                    <td>{c.farmer_name || '—'}</td>
                                                    <td>₹{(c.total_value || 0).toLocaleString('en-IN')}</td>
                                                    <td>
                                                        <span className={`status-tag ${c.status === 'active' || c.status === 'signed' ? 'status-active' : c.status === 'pending' ? 'status-pending' : 'status-info'}`}>
                                                            {c.status || 'Draft'}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>

                            {/* Right Column: Risk + Quality */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {/* Risk Indicator */}
                                <div className="card">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                        <AlertTriangle size={16} color="var(--warning)" />
                                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                                            {language === 'mr' ? 'जोखीम निर्देशक' : language === 'hi' ? 'जोखिम संकेतक' : 'Risk Overview'}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                        {[
                                            { label: language === 'mr' ? 'कमी जोखीम' : language === 'hi' ? 'कम जोखिम' : 'Low Risk', pct: '65%', color: 'var(--success)' },
                                            { label: language === 'mr' ? 'मध्यम' : language === 'hi' ? 'मध्यम' : 'Medium', pct: '25%', color: 'var(--warning)' },
                                            { label: language === 'mr' ? 'उच्च' : language === 'hi' ? 'उच्च' : 'High', pct: '10%', color: 'var(--error)' },
                                        ].map((r, i) => (
                                            <div key={i}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.3rem' }}>
                                                    <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{r.label}</span>
                                                    <span style={{ color: r.color, fontWeight: 700 }}>{r.pct}</span>
                                                </div>
                                                <div style={{ height: '5px', background: 'var(--bg-subtle)', borderRadius: '3px', overflow: 'hidden' }}>
                                                    <div style={{ width: r.pct, height: '100%', background: r.color, borderRadius: '3px', transition: 'width 0.5s ease' }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Quality Snapshot */}
                                <div className="card">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                        <ShieldCheck size={16} color="var(--primary)" />
                                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                                            {language === 'mr' ? 'गुणवत्ता सारांश' : language === 'hi' ? 'गुणवत्ता सारांश' : 'Quality Summary'}
                                        </span>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                        {[
                                            { val: '94%', label: language === 'mr' ? 'उत्तीर्ण दर' : language === 'hi' ? 'उत्तीर्ण दर' : 'Pass Rate' },
                                            { val: '12', label: language === 'mr' ? 'तपासणी' : language === 'hi' ? 'निरीक्षण' : 'Inspections' },
                                        ].map((q, i) => (
                                            <div key={i} style={{ textAlign: 'center', padding: '0.75rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
                                                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>{q.val}</div>
                                                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 500 }}>{q.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── Marketplace Tab ── */}
                {activeTab === 'marketplace' && (
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                                {language === 'mr' ? 'शेतकरी बाजार' : language === 'hi' ? 'किसान बाजार' : 'Farmer Marketplace'}
                            </h1>
                            <button onClick={() => setShowPostModal(true)} className="btn btn-primary btn-sm">
                                <Plus size={16} /> {language === 'mr' ? 'आवश्यकता पोस्ट करा' : language === 'hi' ? 'आवश्यकता पोस्ट करें' : 'Post Requirement'}
                            </button>
                        </div>

                        {/* Search Bar */}
                        <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }} />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder={language === 'mr' ? 'शेतकरी, पीक किंवा स्थान शोधा...' : language === 'hi' ? 'किसान, फसल या स्थान खोजें...' : 'Search farmers, crops, or location...'}
                                style={{ width: '100%', padding: '0.85rem 1rem 0.85rem 2.8rem' }}
                            />
                        </div>

                        {/* Farmer Cards */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                            {farmers.length === 0 ? (
                                <div className="card" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem' }}>
                                    <Users size={32} color="var(--text-faint)" style={{ marginBottom: '0.75rem' }} />
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                        {language === 'mr' ? 'शेतकरी उपलब्ध नाहीत' : language === 'hi' ? 'कोई किसान उपलब्ध नहीं' : 'No farmers available'}
                                    </p>
                                </div>
                            ) : (
                                farmers.filter(f => {
                                    if (!searchQuery) return true;
                                    const q = searchQuery.toLowerCase();
                                    return (f.full_name?.toLowerCase().includes(q) || f.crop_type?.toLowerCase().includes(q) || f.location?.toLowerCase().includes(q));
                                }).map(farmer => (
                                    <div key={farmer.id} className="card card-interactive">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                                            <div style={{
                                                width: '44px', height: '44px', borderRadius: '12px',
                                                background: 'var(--primary-surface)', color: 'var(--primary)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontWeight: 700, fontSize: '1rem',
                                            }}>
                                                {farmer.full_name?.charAt(0) || 'F'}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{farmer.full_name}</div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                                    <MapPin size={12} /> {farmer.location || 'Maharashtra'}
                                                </div>
                                            </div>
                                            <span className="trust-badge">
                                                <CheckCircle size={11} /> {language === 'mr' ? 'सत्यापित' : language === 'hi' ? 'सत्यापित' : 'Verified'}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                                            {(farmer.crops || [farmer.crop_type]).filter(Boolean).map((crop, i) => (
                                                <span key={i} style={{
                                                    padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-full)',
                                                    background: 'var(--bg-subtle)', fontSize: '0.75rem', fontWeight: 600,
                                                    color: 'var(--text-secondary)',
                                                }}>
                                                    {crop}
                                                </span>
                                            ))}
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                                {farmer.land_size || '—'} acres
                                            </div>
                                            <button
                                                onClick={() => { setSelectedFarmer(farmer); setShowContract(true); }}
                                                className="btn btn-primary btn-sm"
                                            >
                                                {language === 'mr' ? 'निवडा' : language === 'hi' ? 'चुनें' : 'Select'} <ArrowRight size={14} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {/* ── Contracts Tab ── */}
                {activeTab === 'contracts' && (
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                            {language === 'mr' ? 'करार व्यवस्थापन' : language === 'hi' ? 'अनुबंध प्रबंधन' : 'Contract Management'}
                        </h1>
                        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            {contracts.length === 0 ? (
                                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                    <FileText size={32} color="var(--text-faint)" style={{ marginBottom: '0.75rem' }} />
                                    <p>{language === 'mr' ? 'करार नाहीत' : language === 'hi' ? 'कोई अनुबंध नहीं' : 'No contracts found'}</p>
                                </div>
                            ) : (
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>{language === 'mr' ? 'पीक' : language === 'hi' ? 'फसल' : 'Crop'}</th>
                                            <th>{language === 'mr' ? 'शेतकरी' : language === 'hi' ? 'किसान' : 'Farmer'}</th>
                                            <th>{language === 'mr' ? 'प्रमाण' : language === 'hi' ? 'मात्रा' : 'Qty'}</th>
                                            <th>{language === 'mr' ? 'मूल्य' : language === 'hi' ? 'मूल्य' : 'Value'}</th>
                                            <th>{language === 'mr' ? 'स्थिती' : language === 'hi' ? 'स्थिति' : 'Status'}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {contracts.map(c => (
                                            <tr key={c.id}>
                                                <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--text-faint)' }}>#{c.id?.slice(-6)}</td>
                                                <td style={{ fontWeight: 600 }}>{c.crop_type || '—'}</td>
                                                <td>{c.farmer_name || '—'}</td>
                                                <td>{c.quantity} {c.unit || 'q'}</td>
                                                <td style={{ fontWeight: 600 }}>₹{(c.total_value || 0).toLocaleString('en-IN')}</td>
                                                <td>
                                                    <span className={`status-tag ${c.status === 'active' || c.status === 'signed' ? 'status-active' : c.status === 'pending' ? 'status-pending' : 'status-info'}`}>
                                                        {c.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                )}

                {/* ── Financing Tab ── */}
                {activeTab === 'financing' && (
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                            {language === 'mr' ? 'व्यवसाय वित्तपुरवठा' : language === 'hi' ? 'व्यवसाय वित्तपोषण' : 'Business Financing'}
                        </h1>
                        <div className="card" style={{ maxWidth: '550px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                <div style={{
                                    width: '48px', height: '48px', borderRadius: '14px',
                                    background: 'var(--secondary-surface)', color: 'var(--secondary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <IndianRupee size={24} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                                        {language === 'mr' ? 'व्यवसाय कर्ज' : language === 'hi' ? 'व्यवसाय ऋण' : 'Business Loan'}
                                    </div>
                                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                        {language === 'mr' ? 'करार-आधारित कर्ज' : language === 'hi' ? 'अनुबंध-आधारित ऋण' : 'Contract-backed lending'}
                                    </div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
                                {[
                                    language === 'mr' ? '✓ करारावर आधारित कर्ज मंजुरी' : language === 'hi' ? '✓ अनुबंध-आधारित ऋण स्वीकृति' : '✓ Contract-backed loan approval',
                                    language === 'mr' ? '✓ स्पर्धात्मक व्याजदर' : language === 'hi' ? '✓ प्रतिस्पर्धी ब्याज दरें' : '✓ Competitive interest rates',
                                    language === 'mr' ? '✓ जलद वितरण' : language === 'hi' ? '✓ त्वरित वितरण' : '✓ Fast disbursement',
                                ].map((f, i) => (
                                    <div key={i} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{f}</div>
                                ))}
                            </div>
                            <button onClick={() => setShowLoan(true)} className="btn btn-clay" style={{ width: '100%' }}>
                                {language === 'mr' ? 'कर्जासाठी अर्ज करा' : language === 'hi' ? 'ऋण के लिए आवेदन करें' : 'Apply for Loan'} <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                )}

                {/* ── Quality Tab ── */}
                {activeTab === 'quality' && (
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                            {language === 'mr' ? 'गुणवत्ता नियंत्रण' : language === 'hi' ? 'गुणवत्ता नियंत्रण' : 'Quality Control'}
                        </h1>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                            {[
                                { val: '94%', label: language === 'mr' ? 'एकूण उत्तीर्ण' : language === 'hi' ? 'कुल उत्तीर्ण' : 'Overall Pass', color: 'var(--success)' },
                                { val: '12', label: language === 'mr' ? 'तपासणी' : language === 'hi' ? 'निरीक्षण' : 'Inspections', color: 'var(--info)' },
                                { val: '2', label: language === 'mr' ? 'प्रलंबित' : language === 'hi' ? 'लंबित' : 'Pending', color: 'var(--warning)' },
                            ].map((q, i) => (
                                <div key={i} className="stat-card" style={{ alignItems: 'center', textAlign: 'center' }}>
                                    <div className="stat-card-value" style={{ color: q.color }}>{q.val}</div>
                                    <div className="stat-card-label">{q.label}</div>
                                </div>
                            ))}
                        </div>
                        <div className="card" style={{ background: 'var(--bg-subtle)', borderStyle: 'dashed' }}>
                            <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)' }}>
                                <ShieldCheck size={28} color="var(--text-faint)" style={{ marginBottom: '0.5rem' }} />
                                <p style={{ fontSize: '0.9rem' }}>
                                    {language === 'mr' ? 'तपासणी अहवाल लवकरच उपलब्ध होतील' : language === 'hi' ? 'निरीक्षण रिपोर्ट जल्द उपलब्ध होंगी' : 'Inspection reports will appear here'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* ── Modals ── */}
            {showContract && selectedFarmer && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                    backdropFilter: 'blur(4px)',
                }}>
                    <div style={{
                        background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
                        maxWidth: '600px', width: '90%', maxHeight: '90vh', overflow: 'auto',
                        boxShadow: 'var(--shadow-xl)',
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
                            <span style={{ fontWeight: 700 }}>{language === 'mr' ? 'करार तयार करा' : language === 'hi' ? 'अनुबंध बनाएं' : 'Create Contract'}</span>
                            <button onClick={() => { setShowContract(false); setSelectedFarmer(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                <X size={20} />
                            </button>
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <ContractFlow farmer={selectedFarmer} onClose={() => { setShowContract(false); setSelectedFarmer(null); }} />
                        </div>
                    </div>
                </div>
            )}

            {showLoan && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                    backdropFilter: 'blur(4px)',
                }}>
                    <div style={{
                        background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
                        maxWidth: '600px', width: '90%', maxHeight: '90vh', overflow: 'auto',
                        boxShadow: 'var(--shadow-xl)',
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
                            <span style={{ fontWeight: 700 }}>{language === 'mr' ? 'कर्ज अर्ज' : language === 'hi' ? 'ऋण आवेदन' : 'Loan Application'}</span>
                            <button onClick={() => setShowLoan(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                <X size={20} />
                            </button>
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <LoanApplicationFlow onClose={() => setShowLoan(false)} />
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @media (max-width: 768px) {
                    .sidebar-layout { grid-template-columns: 1fr !important; }
                    .sidebar { display: none !important; }
                    .mobile-tabs { display: flex !important; }
                    main [style*="grid-template-columns: 1.3fr"] { grid-template-columns: 1fr !important; }
                    main [style*="grid-template-columns: repeat(4"] { grid-template-columns: 1fr 1fr !important; }
                    main [style*="grid-template-columns: repeat(auto-fill"] { grid-template-columns: 1fr !important; }
                    main [style*="grid-template-columns: 1fr 1fr 1fr"] { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default BusinessDashboard;
