import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signupUser } from '../services/api';

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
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
      await signupUser(form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step === 1 && !form.name) {
      setError('Please enter your name');
      return;
    }
    if (step === 2 && !form.email) {
      setError('Please enter your email');
      return;
    }
    setError('');
    setStep(prev => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setError('');
    setStep(prev => Math.max(prev - 1, 1));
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
      maxWidth: '520px',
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
    
    // Stepper
    stepper: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '40px',
    },
    stepItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    stepCircle: {
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1rem',
      fontWeight: '700',
      transition: 'all 0.3s ease',
    },
    stepLine: {
      width: '40px',
      height: '3px',
      borderRadius: '2px',
      transition: 'all 0.3s ease',
    },
    
    // Header
    logoSection: {
      textAlign: 'center',
      marginBottom: '32px',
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
      marginBottom: '8px',
      fontWeight: '500',
    },
    stepTitle: {
      fontSize: '1.3rem',
      fontWeight: '700',
      color: theme.black,
      textAlign: 'center',
      marginBottom: '24px',
    },
    
    // Error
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
    
    // Form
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
    hint: {
      fontSize: '0.85rem',
      color: theme.gray,
      fontWeight: '500',
      marginTop: '4px',
    },
    
    // Password strength
    strengthBar: {
      display: 'flex',
      gap: '6px',
      marginTop: '12px',
    },
    strengthSegment: {
      flex: 1,
      height: '6px',
      borderRadius: '3px',
      background: theme.lightGray,
      transition: 'all 0.3s ease',
    },
    
    // Buttons
    buttonGroup: {
      display: 'flex',
      gap: '16px',
      marginTop: '8px',
    },
    btnPrimary: {
      flex: 1,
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
    },
    btnSecondary: {
      padding: '20px 28px',
      borderRadius: '16px',
      border: `2px solid ${theme.lightGray}`,
      background: theme.white,
      color: theme.black,
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s ease',
    },
    btnFull: {
      width: '100%',
    },
    
    // Benefits
    benefits: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      marginBottom: '24px',
    },
    benefitItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px 20px',
      background: theme.lightGray,
      borderRadius: '16px',
      transition: 'all 0.3s ease',
    },
    benefitIcon: {
      width: '48px',
      height: '48px',
      borderRadius: '14px',
      background: theme.white,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5rem',
      boxShadow: `0 4px 12px ${theme.shadow}`,
    },
    benefitText: {
      flex: 1,
    },
    benefitTitle: {
      fontSize: '1rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '4px',
    },
    benefitDesc: {
      fontSize: '0.9rem',
      color: theme.gray,
    },
    
    // Footer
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
    terms: {
      fontSize: '0.85rem',
      color: theme.gray,
      textAlign: 'center',
      marginTop: '20px',
      lineHeight: '1.6',
    },
    termsLink: {
      color: theme.orange,
      fontWeight: '600',
      textDecoration: 'none',
    },
  };

  const getPasswordStrength = (password) => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return Math.min(strength, 4);
  };

  const passwordStrength = getPasswordStrength(form.password);

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <>
            <h2 style={styles.stepTitle}>What's your name? 👋</h2>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>👤</span>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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
              <p style={styles.hint}>This is how we'll address you in the app</p>
            </div>
            
            <div style={styles.benefits}>
              {[
                { icon: '🎯', title: 'Smart Goal Tracking', desc: 'AI-powered daily task generation' },
                { icon: '🔥', title: 'Streak Building', desc: 'Build consistency with visual tracking' },
                { icon: '📊', title: 'Progress Analytics', desc: 'Beautiful insights on your journey' },
              ].map((benefit, i) => (
                <div key={i} style={styles.benefitItem}>
                  <div style={styles.benefitIcon}>{benefit.icon}</div>
                  <div style={styles.benefitText}>
                    <div style={styles.benefitTitle}>{benefit.title}</div>
                    <div style={styles.benefitDesc}>{benefit.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={nextStep}
              style={{...styles.btnPrimary, ...styles.btnFull}}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = `0 15px 40px ${theme.orange}50`;
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = `0 10px 30px ${theme.orange}40`;
              }}
            >
              <span>Continue</span>
              <span>→</span>
            </button>
          </>
        );
      
      case 2:
        return (
          <>
            <h2 style={styles.stepTitle}>Your email address 📧</h2>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>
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
              <p style={styles.hint}>We'll never share your email with anyone</p>
            </div>

            <div style={styles.buttonGroup}>
              <button
                onClick={prevStep}
                style={styles.btnSecondary}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = theme.orange;
                  e.target.style.background = `${theme.orange}05`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = theme.lightGray;
                  e.target.style.background = theme.white;
                }}
              >
                <span>←</span>
              </button>
              <button
                onClick={nextStep}
                style={styles.btnPrimary}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = `0 15px 40px ${theme.orange}50`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = `0 10px 30px ${theme.orange}40`;
                }}
              >
                <span>Continue</span>
                <span>→</span>
              </button>
            </div>
          </>
        );
      
      case 3:
        return (
          <>
            <h2 style={styles.stepTitle}>Create password 🔐</h2>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>🔐</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min 6 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  minLength="6"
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
              
              {/* Password Strength */}
              <div style={styles.strengthBar}>
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    style={{
                      ...styles.strengthSegment,
                      background: i < passwordStrength 
                        ? passwordStrength >= 3 ? theme.success : passwordStrength >= 2 ? theme.warning : theme.orange
                        : theme.lightGray,
                    }}
                  />
                ))}
              </div>
              <p style={styles.hint}>
                {passwordStrength === 0 && 'Enter a password'}
                {passwordStrength === 1 && 'Weak - Add more characters'}
                {passwordStrength === 2 && 'Fair - Add numbers or symbols'}
                {passwordStrength >= 3 && 'Strong password! 💪'}
              </p>
            </div>

            <div style={styles.buttonGroup}>
              <button
                onClick={prevStep}
                style={styles.btnSecondary}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = theme.orange;
                  e.target.style.background = `${theme.orange}05`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = theme.lightGray;
                  e.target.style.background = theme.white;
                }}
              >
                <span>←</span>
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading || form.password.length < 6}
                style={{
                  ...styles.btnPrimary,
                  opacity: loading || form.password.length < 6 ? 0.7 : 1,
                  cursor: loading || form.password.length < 6 ? 'not-allowed' : 'pointer',
                }}
              >
                <span>{loading ? 'Creating...' : '🚀 Create Account'}</span>
              </button>
            </div>

            <p style={styles.terms}>
              By creating an account, you agree to our{' '}
              <Link to="/terms" style={styles.termsLink}>Terms</Link> and{' '}
              <Link to="/privacy" style={styles.termsLink}>Privacy Policy</Link>
            </p>
          </>
        );
      
      default:
        return null;
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.decoration} />
        
        {/* Logo */}
        <div style={styles.logoSection}>
          <div style={styles.logoIcon}>⚡</div>
        </div>

        {/* Title */}
        <h1 style={styles.title}>Join Execution</h1>
        <p style={styles.subtitle}>Start crushing your goals today</p>

        {/* Stepper */}
        <div style={styles.stepper}>
          {[1, 2, 3].map((num, idx) => (
            <div key={num} style={styles.stepItem}>
              <div style={{
                ...styles.stepCircle,
                background: step >= num 
                  ? `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})` 
                  : theme.lightGray,
                color: step >= num ? theme.white : theme.gray,
                boxShadow: step >= num ? `0 4px 15px ${theme.orange}40` : 'none',
              }}>
                {step > num ? '✓' : num}
              </div>
              {idx < 2 && (
                <div style={{
                  ...styles.stepLine,
                  background: step > num ? theme.orange : theme.lightGray,
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div style={styles.errorMessage}>
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form Content */}
        {renderStep()}

        {/* Footer */}
        <div style={styles.footer}>
          <p style={styles.footerText}>
            Already have an account?
            <Link 
              to="/login" 
              style={styles.footerLink}
              onMouseEnter={(e) => e.target.style.color = theme.orangeDark}
              onMouseLeave={(e) => e.target.style.color = theme.orange}
            >
              Sign in →
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
      `}</style>
    </div>
  );
}

export default Signup;