import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Globe, LogOut, ChevronDown, Menu, X, Sun, Moon } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { language, setLanguage, t } = useTranslation();
    const { user, signOut } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isLanding = location.pathname === '/';

    const handleLogout = async () => {
        setShowUserMenu(false);
        await signOut();
        navigate('/');
    };

    const getUserDisplay = () => {
        if (!user) return null;
        return user.email?.split('@')[0] || 'User';
    };

    const getUserRole = () => {
        const path = location.pathname;
        if (path.includes('farmer')) return 'Farmer';
        if (path.includes('business')) return 'Business';
        if (path.includes('bank')) return 'Bank';
        return null;
    };

    const langLabels = { en: 'EN', hi: 'हि', mr: 'म' };
    const langFull = { en: 'English', hi: 'हिन्दी', mr: 'मराठी' };

    return (
        <header style={{
            padding: '0 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            height: '64px',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--border-light)',
        }}>
            {/* Left — Brand */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <Link to="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textDecoration: 'none'
                }}>
                    {/* Logo Mark */}
                    <div style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '10px',
                        background: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        <span style={{
                            color: 'white',
                            fontSize: '1.15rem',
                            fontFamily: 'var(--font-display)',
                            fontWeight: 800,
                            lineHeight: 1,
                        }}>A</span>
                        {/* Subtle leaf accent line */}
                        <div style={{
                            position: 'absolute',
                            bottom: '4px',
                            right: '4px',
                            width: '8px',
                            height: '8px',
                            borderRadius: '0 50% 0 50%',
                            background: 'rgba(255,255,255,0.25)',
                        }} />
                    </div>
                    <span style={{
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        letterSpacing: '-0.03em',
                        color: 'var(--text-main)',
                    }}>
                        Agriance
                    </span>
                </Link>

                {/* Nav links (desktop) */}
                {isLanding && (
                    <nav className="hide-mobile" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        marginLeft: '1rem',
                    }}>
                        <a href="#how-it-works" style={{
                            padding: '0.4rem 0.75rem',
                            fontSize: '0.88rem',
                            color: 'var(--text-muted)',
                            fontWeight: 500,
                            borderRadius: 'var(--radius-sm)',
                            transition: 'var(--transition-fast)',
                        }}>How It Works</a>
                        <a href="#security" style={{
                            padding: '0.4rem 0.75rem',
                            fontSize: '0.88rem',
                            color: 'var(--text-muted)',
                            fontWeight: 500,
                            borderRadius: 'var(--radius-sm)',
                            transition: 'var(--transition-fast)',
                        }}>Security</a>
                        <Link to="/blog" style={{
                            padding: '0.4rem 0.75rem',
                            fontSize: '0.88rem',
                            color: 'var(--text-muted)',
                            fontWeight: 500,
                            borderRadius: 'var(--radius-sm)',
                            transition: 'var(--transition-fast)',
                        }}>Blog</Link>
                    </nav>
                )}
            </div>

            {/* Right — Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {/* Language Toggle */}
                <div className="lang-toggle hide-mobile">
                    {['en', 'hi', 'mr'].map((lang) => (
                        <button
                            key={lang}
                            onClick={() => setLanguage(lang)}
                            className={language === lang ? 'active' : ''}
                            title={langFull[lang]}
                        >
                            {langLabels[lang]}
                        </button>
                    ))}
                </div>

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    title={isDark ? 'Light mode' : 'Dark mode'}
                    style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-light)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        transition: 'var(--transition-fast)',
                    }}
                >
                    {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                {/* Auth Buttons / User Menu */}
                {user ? (
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.6rem',
                                padding: '0.35rem 0.75rem 0.35rem 0.35rem',
                                background: 'var(--bg-subtle)',
                                border: '1px solid var(--border)',
                                borderRadius: 'var(--radius-sm)',
                                cursor: 'pointer',
                            }}
                        >
                            <div style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '8px',
                                background: 'var(--primary)',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.8rem',
                                fontWeight: 700,
                            }}>
                                {getUserDisplay()?.charAt(0).toUpperCase()}
                            </div>
                            <div className="hide-mobile" style={{ textAlign: 'left' }}>
                                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.2 }}>
                                    {getUserDisplay()}
                                </div>
                                {getUserRole() && (
                                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                                        {getUserRole()}
                                    </div>
                                )}
                            </div>
                            <ChevronDown size={14} color="var(--text-faint)" className="hide-mobile" />
                        </button>

                        {showUserMenu && (
                            <>
                                <div
                                    style={{
                                        position: 'fixed',
                                        inset: 0,
                                        zIndex: 998,
                                    }}
                                    onClick={() => setShowUserMenu(false)}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: 'calc(100% + 6px)',
                                    right: 0,
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border)',
                                    borderRadius: 'var(--radius-md)',
                                    boxShadow: 'var(--shadow-lg)',
                                    minWidth: '220px',
                                    zIndex: 999,
                                    overflow: 'hidden',
                                }}>
                                    <div style={{
                                        padding: '0.85rem 1rem',
                                        borderBottom: '1px solid var(--border-light)',
                                    }}>
                                        <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>
                                            Signed in as
                                        </div>
                                        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-main)' }}>
                                            {user.email}
                                        </div>
                                    </div>

                                    {/* Mobile language switch */}
                                    <div style={{
                                        padding: '0.75rem 1rem',
                                        borderBottom: '1px solid var(--border-light)',
                                        display: 'flex',
                                        gap: '0.5rem',
                                    }}>
                                        {['en', 'hi', 'mr'].map(lang => (
                                            <button
                                                key={lang}
                                                onClick={() => { setLanguage(lang); setShowUserMenu(false); }}
                                                style={{
                                                    flex: 1,
                                                    padding: '0.4rem',
                                                    borderRadius: '6px',
                                                    border: language === lang ? '1.5px solid var(--primary)' : '1.5px solid var(--border)',
                                                    background: language === lang ? 'var(--primary-surface)' : 'transparent',
                                                    color: language === lang ? 'var(--primary)' : 'var(--text-muted)',
                                                    fontWeight: language === lang ? 700 : 500,
                                                    fontSize: '0.78rem',
                                                    cursor: 'pointer',
                                                }}
                                            >
                                                {langFull[lang]}
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        onClick={handleLogout}
                                        style={{
                                            width: '100%',
                                            padding: '0.85rem 1rem',
                                            border: 'none',
                                            background: 'none',
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.6rem',
                                            color: 'var(--error)',
                                            fontWeight: 600,
                                            fontSize: '0.88rem',
                                            transition: 'var(--transition-fast)',
                                        }}
                                    >
                                        <LogOut size={16} /> Sign out
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                            onClick={() => navigate('/login')}
                            className="btn btn-ghost"
                            style={{ fontSize: '0.88rem' }}
                        >
                            Sign in
                        </button>
                        <button
                            onClick={() => navigate('/register')}
                            className="btn btn-primary btn-sm"
                        >
                            Get Started
                        </button>
                    </div>
                )}

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    style={{
                        display: 'none',
                        width: '36px',
                        height: '36px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-light)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                    }}
                    className="mobile-menu-btn"
                >
                    {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div style={{
                    position: 'fixed',
                    top: '64px',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'var(--bg-main)',
                    zIndex: 997,
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                }}>
                    {/* Mobile Language */}
                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-faint)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                            Language
                        </div>
                        <div className="lang-toggle" style={{ width: '100%' }}>
                            {['en', 'hi', 'mr'].map((lang) => (
                                <button
                                    key={lang}
                                    onClick={() => { setLanguage(lang); setMobileMenuOpen(false); }}
                                    className={language === lang ? 'active' : ''}
                                    style={{ flex: 1 }}
                                >
                                    {langFull[lang]}
                                </button>
                            ))}
                        </div>
                    </div>

                    {isLanding && (
                        <>
                            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} style={{ padding: '1rem', fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)', borderRadius: 'var(--radius-sm)' }}>
                                How It Works
                            </a>
                            <a href="#security" onClick={() => setMobileMenuOpen(false)} style={{ padding: '1rem', fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)', borderRadius: 'var(--radius-sm)' }}>
                                Security
                            </a>
                            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} style={{ padding: '1rem', fontSize: '1rem', fontWeight: 500, color: 'var(--text-main)', borderRadius: 'var(--radius-sm)' }}>
                                Blog
                            </Link>
                        </>
                    )}

                    <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {!user && (
                            <>
                                <button onClick={() => { navigate('/login'); setMobileMenuOpen(false); }} className="btn btn-secondary" style={{ width: '100%' }}>
                                    Sign in
                                </button>
                                <button onClick={() => { navigate('/register'); setMobileMenuOpen(false); }} className="btn btn-primary" style={{ width: '100%' }}>
                                    Get Started
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}

            <style>{`
                @media (max-width: 768px) {
                    .mobile-menu-btn {
                        display: flex !important;
                    }
                }
            `}</style>
        </header>
    );
};

export default Header;
