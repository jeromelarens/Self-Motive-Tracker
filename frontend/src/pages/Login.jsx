import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import useAuth from '../hooks/useAuth';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const theme = {
    white: '#FFFFFF',
    cream: '#FFF8F3',
    orange: '#FF6B35',
    orangeLight: '#FF8C61',
    orangeDark: '#E85D04',
    black: '#1A1A1A',
    gray: '#6B7280',
    lightGray: '#F3F4F6',
    danger: '#EF4444',
    success: '#10B981',
    shadow: 'rgba(0, 0, 0, 0.08)',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await loginUser(form);
      
      // FIX: Store token in localStorage for API calls
      // Assumes your API returns: { token: "...", user: {...} }
      // Adjust 'res.data.token' based on your actual API response structure
      const token = res.data.token || res.data.accessToken;
      if (token) {
        localStorage.setItem('token', token);
      }
      
      // Pass user data to auth context
      login(res.data.user || res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      width: '100%',
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${theme.cream} 0%, ${theme.white} 50%, ${theme.orange}10 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: "'Space Grotesk', system-ui, sans-serif",
    },
    container: {
      width: '100%',
      maxWidth: '480px',
      background: theme.white,
      borderRadius: '32px',
      padding: '48px',
      boxShadow: `0 20px 60px ${theme.shadow}`,
      position: 'relative',
      overflow: 'hidden',
    },
    decoration: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '6px',
      background: `linear-gradient(90deg, ${theme.orange}, ${theme.orangeDark})`,
    },
    logoSection: {
      textAlign: 'center',
      marginBottom: '40px',
    },
    logoIcon: {
      width: '70px',
      height: '70px',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2rem',
      margin: '0 auto 20px',
      boxShadow: `0 10px 30px ${theme.orange}40`,
    },
    brandName: {
      fontSize: '1.8rem',
      fontWeight: '800',
      color: theme.black,
      letterSpacing: '-1px',
      marginBottom: '8px',
    },
    brandTagline: {
      fontSize: '1rem',
      color: theme.gray,
      fontWeight: '500',
    },
    title: {
      fontSize: '2rem',
      fontWeight: '800',
      color: theme.black,
      marginBottom: '8px',
      textAlign: 'center',
      letterSpacing: '-1px',
    },
    subtitle: {
      fontSize: '1rem',
      color: theme.gray,
      textAlign: 'center',
      marginBottom: '32px',
      fontWeight: '500',
    },
    errorMessage: {
      background: `${theme.danger}10`,
      border: `2px solid ${theme.danger}30`,
      borderRadius: '16px',
      padding: '16px 20px',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: theme.danger,
      fontSize: '0.95rem',
      fontWeight: '600',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    label: {
      fontSize: '0.95rem',
      fontWeight: '700',
      color: theme.black,
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    inputWrapper: {
      position: 'relative',
    },
    inputIcon: {
      position: 'absolute',
      left: '18px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '1.2rem',
      color: theme.gray,
      zIndex: 2,
    },
    input: {
      width: '100%',
      padding: '18px 18px 18px 52px',
      borderRadius: '16px',
      border: `2px solid ${theme.lightGray}`,
      fontSize: '1.05rem',
      fontFamily: 'inherit',
      background: theme.white,
      transition: 'all 0.3s ease',
      outline: 'none',
      color: theme.black,
    },
    passwordToggle: {
      position: 'absolute',
      right: '18px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.2rem',
      color: theme.gray,
      padding: '4px',
      zIndex: 2,
    },
    options: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '-8px',
    },
    rememberMe: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer',
    },
    checkbox: {
      width: '22px',
      height: '22px',
      borderRadius: '6px',
      border: `2px solid ${theme.lightGray}`,
      cursor: 'pointer',
      accentColor: theme.orange,
    },
    rememberLabel: {
      fontSize: '0.95rem',
      color: theme.gray,
      fontWeight: '600',
    },
    forgotLink: {
      fontSize: '0.95rem',
      color: theme.orange,
      fontWeight: '700',
      textDecoration: 'none',
      transition: 'all 0.3s ease',
    },
    submitBtn: {
      width: '100%',
      padding: '20px',
      borderRadius: '16px',
      border: 'none',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      color: theme.white,
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      boxShadow: `0 10px 30px ${theme.orange}40`,
      transition: 'all 0.3s ease',
      marginTop: '8px',
    },
    submitBtnDisabled: {
      opacity: 0.7,
      cursor: 'not-allowed',
    },
    divider: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      margin: '24px 0',
      color: theme.gray,
      fontSize: '0.9rem',
      fontWeight: '600',
    },
    dividerLine: {
      flex: 1,
      height: '2px',
      background: theme.lightGray,
      borderRadius: '1px',
    },
    socialButtons: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px',
      marginBottom: '24px',
    },
    socialBtn: {
      padding: '14px',
      borderRadius: '14px',
      border: `2px solid ${theme.lightGray}`,
      background: theme.white,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      fontSize: '0.95rem',
      fontWeight: '700',
      color: theme.black,
      transition: 'all 0.3s ease',
    },
    footer: {
      textAlign: 'center',
      marginTop: '32px',
      paddingTop: '32px',
      borderTop: `2px solid ${theme.lightGray}`,
    },
    footerText: {
      fontSize: '1rem',
      color: theme.gray,
      fontWeight: '500',
    },
    footerLink: {
      color: theme.orange,
      fontWeight: '700',
      textDecoration: 'none',
      marginLeft: '8px',
      transition: 'all 0.3s ease',
    },
    securityBadge: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      marginTop: '24px',
      fontSize: '0.85rem',
      color: theme.gray,
      fontWeight: '600',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.decoration} />
        
        <div style={styles.logoSection}>
          <div style={styles.logoIcon}>⚡</div>
          <div style={styles.brandName}>Execution</div>
          <div style={styles.brandTagline}>Track. Execute. Achieve.</div>
        </div>

        <h1 style={styles.title}>Welcome Back! 👋</h1>
        <p style={styles.subtitle}>Sign in to continue crushing your goals</p>

        {error && (
          <div style={styles.errorMessage}>
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>📧</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = theme.orange;
                  e.target.style.boxShadow = `0 0 0 4px ${theme.orange}15`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.lightGray;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>🔐</span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                style={{...styles.input, paddingRight: '52px'}}
                onFocus={(e) => {
                  e.target.style.borderColor = theme.orange;
                  e.target.style.boxShadow = `0 0 0 4px ${theme.orange}15`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.lightGray;
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button
                type="button"
                style={styles.passwordToggle}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <div style={styles.options}>
            <label style={styles.rememberMe}>
              <input type="checkbox" style={styles.checkbox} />
              <span style={styles.rememberLabel}>Remember me</span>
            </label>
            <Link 
              to="/forgot-password" 
              style={styles.forgotLink}
              onMouseEnter={(e) => e.target.style.color = theme.orangeDark}
              onMouseLeave={(e) => e.target.style.color = theme.orange}
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.submitBtn,
              ...(loading ? styles.submitBtnDisabled : {}),
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = `0 15px 40px ${theme.orange}50`;
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = `0 10px 30px ${theme.orange}40`;
            }}
          >
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
            <span style={{fontSize: '1.3rem'}}>{loading ? '⏳' : '→'}</span>
          </button>
        </form>

        <div style={styles.divider}>
          <div style={styles.dividerLine} />
          <span>or continue with</span>
          <div style={styles.dividerLine} />
        </div>

        <div style={styles.socialButtons}>
          <button 
            style={styles.socialBtn}
            onMouseEnter={(e) => {
              e.target.style.borderColor = theme.orange;
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = theme.lightGray;
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <span>🌐</span>
            <span>Google</span>
          </button>
          <button 
            style={styles.socialBtn}
            onMouseEnter={(e) => {
              e.target.style.borderColor = theme.orange;
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = theme.lightGray;
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <span>💼</span>
            <span>GitHub</span>
          </button>
        </div>

        <div style={styles.footer}>
          <p style={styles.footerText}>
            Don't have an account?
            <Link 
              to="/signup" 
              style={styles.footerLink}
              onMouseEnter={(e) => e.target.style.color = theme.orangeDark}
              onMouseLeave={(e) => e.target.style.color = theme.orange}
            >
              Create one free →
            </Link>
          </p>
        </div>

        <div style={styles.securityBadge}>
          <span>🔒</span>
          <span>Secured with JWT Authentication</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
      `}</style>
    </div>
  );
}

export default Login;