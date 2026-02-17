import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, AlertCircle, Shield, CheckCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from '../contexts/LanguageContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { language } = useTranslation();

  const { signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/roles';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const { data, error } = await signIn(email, password);

    if (error) {
      setError(error);
      setIsLoading(false);
    } else {
      navigate(from, { replace: true });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError(null);
      const { error } = await signInWithGoogle();
      if (error) setError(error);
    } catch (err) {
      setError(err.message || 'Failed to sign in with Google');
    }
  };

  const trustPoints = [
    { icon: <Shield size={16} />, text: language === 'mr' ? 'AES-256 एन्क्रिप्टेड' : language === 'hi' ? 'AES-256 एन्क्रिप्टेड' : 'AES-256 Encrypted' },
    { icon: <CheckCircle size={16} />, text: language === 'mr' ? 'KYC सत्यापित' : language === 'hi' ? 'KYC सत्यापित' : 'KYC Verified Users' },
    { icon: <Lock size={16} />, text: language === 'mr' ? 'बँक-दर्जा सुरक्षा' : language === 'hi' ? 'बैंक-स्तर सुरक्षा' : 'Bank-Grade Security' },
  ];

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      background: 'var(--bg-main)',
    }}>
      {/* Left Panel — Brand */}
      <div className="hide-mobile" style={{
        background: 'var(--primary)',
        padding: '3rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative pattern */}
        <div style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.04,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '420px' }}>
          {/* Logo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            marginBottom: '3rem',
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{
                color: 'white',
                fontSize: '1.3rem',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
              }}>A</span>
            </div>
            <span style={{
              color: 'white',
              fontWeight: 700,
              fontSize: '1.4rem',
              letterSpacing: '-0.03em',
            }}>Agriance</span>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.5rem',
            fontWeight: 700,
            color: 'white',
            lineHeight: 1.15,
            marginBottom: '1.5rem',
          }}>
            {language === 'mr'
              ? 'शेतीसाठी विश्वासाचा पाया'
              : language === 'hi'
                ? 'कृषि के लिए विश्वास का आधार'
                : 'Trust infrastructure for agriculture'
            }
          </h2>

          <p style={{
            color: 'rgba(255,255,255,0.65)',
            fontSize: '1.05rem',
            lineHeight: 1.7,
            marginBottom: '3rem',
          }}>
            {language === 'mr'
              ? 'शेतकरी, व्यापारी, आणि बँकांना सत्यापित करारांद्वारे जोडतो.'
              : language === 'hi'
                ? 'किसानों, व्यापारियों, और बैंकों को सत्यापित अनुबंधों से जोड़ता है।'
                : 'Connecting farmers, businesses, and banks through verified contracts.'
            }
          </p>

          {/* Trust Points */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {trustPoints.map((point, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: 'rgba(255,255,255,0.7)',
                fontSize: '0.9rem',
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255,255,255,0.8)',
                  flexShrink: 0,
                }}>
                  {point.icon}
                </div>
                {point.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            maxWidth: '420px',
            width: '100%',
          }}
        >
          <div style={{ marginBottom: '2.5rem' }}>
            <h1 style={{
              fontSize: '1.75rem',
              fontWeight: 700,
              marginBottom: '0.4rem',
              color: 'var(--text-main)',
              letterSpacing: '-0.02em',
            }}>
              {language === 'mr' ? 'पुन्हा स्वागत' : language === 'hi' ? 'फिर से स्वागत है' : 'Welcome back'}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              {language === 'mr' ? 'तुमच्या Agriance खात्यात साइन इन करा' : language === 'hi' ? 'अपने Agriance खाते में साइन इन करें' : 'Sign in to your Agriance account'}
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                padding: '0.85rem 1rem',
                background: 'var(--error-surface)',
                border: '1px solid rgba(184, 84, 80, 0.15)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                color: 'var(--error)',
                fontSize: '0.88rem',
                fontWeight: 500,
              }}
            >
              <AlertCircle size={18} />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.4rem',
                fontWeight: 600,
                fontSize: '0.88rem',
                color: 'var(--text-secondary)',
              }}>
                {language === 'mr' ? 'ईमेल' : language === 'hi' ? 'ईमेल' : 'Email address'}
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-faint)',
                }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem 0.85rem 2.75rem',
                    borderRadius: 'var(--radius-sm)',
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.4rem',
                fontWeight: 600,
                fontSize: '0.88rem',
                color: 'var(--text-secondary)',
              }}>
                {language === 'mr' ? 'पासवर्ड' : language === 'hi' ? 'पासवर्ड' : 'Password'}
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-faint)',
                }} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem 0.85rem 2.75rem',
                    borderRadius: 'var(--radius-sm)',
                  }}
                />
              </div>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.75rem',
            }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                <input type="checkbox" style={{ width: '16px', height: '16px', borderRadius: '4px' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {language === 'mr' ? 'लक्षात ठेवा' : language === 'hi' ? 'याद रखें' : 'Remember me'}
                </span>
              </label>
              <Link to="/forgot-password" style={{
                fontSize: '0.85rem',
                color: 'var(--primary)',
                fontWeight: 600,
              }}>
                {language === 'mr' ? 'पासवर्ड विसरलात?' : language === 'hi' ? 'पासवर्ड भूल गए?' : 'Forgot password?'}
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '0.9rem',
                fontSize: '0.95rem',
                marginBottom: '1rem',
                opacity: isLoading ? 0.7 : 1,
              }}
            >
              {isLoading
                ? (language === 'mr' ? 'साइन इन होत आहे...' : language === 'hi' ? 'साइन इन हो रहा है...' : 'Signing in...')
                : (language === 'mr' ? 'साइन इन करा' : language === 'hi' ? 'साइन इन करें' : 'Sign In')
              }
            </button>

            {/* Divider */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1rem',
              color: 'var(--text-faint)',
              fontSize: '0.82rem',
            }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              <span>{language === 'mr' ? 'किंवा' : language === 'hi' ? 'या' : 'or'}</span>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            </div>

            {/* Google */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '0.85rem',
                background: 'var(--bg-card)',
                border: '1.5px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: 'var(--text-main)',
                marginBottom: '2rem',
                transition: 'var(--transition-fast)',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              {language === 'mr' ? 'Google ने सुरू ठेवा' : language === 'hi' ? 'Google से जारी रखें' : 'Continue with Google'}
            </button>

            <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {language === 'mr' ? 'खाते नाही?' : language === 'hi' ? 'खाता नहीं है?' : "Don't have an account?"}{' '}
              <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 700 }}>
                {language === 'mr' ? 'नोंदणी करा' : language === 'hi' ? 'पंजीकरण करें' : 'Sign up'}
              </Link>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Responsive override */}
      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
