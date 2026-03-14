import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createGoal } from '../services/api';

function CreateGoal() {
  const [form, setForm] = useState({ 
    title: '', 
    duration: '', 
    category: 'learning',
    description: '',
    priority: 'medium'
  });
  const [loading, setLoading] = useState(false);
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
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
    shadow: 'rgba(0, 0, 0, 0.08)',
  };

  const categories = [
    { id: 'learning', icon: '📚', label: 'Learning', desc: 'Master new skills & knowledge', color: '#8B5CF6' },
    { id: 'fitness', icon: '💪', label: 'Fitness', desc: 'Build strength & endurance', color: '#10B981' },
    { id: 'career', icon: '🚀', label: 'Career', desc: 'Level up professionally', color: '#F59E0B' },
    { id: 'personal', icon: '🌱', label: 'Personal', desc: 'Grow as a person', color: '#EC4899' },
    { id: 'creative', icon: '🎨', label: 'Creative', desc: 'Create & express yourself', color: '#06B6D4' },
    { id: 'finance', icon: '💰', label: 'Finance', desc: 'Build wealth & security', color: '#84CC16' },
  ];

  const durations = [
    { days: 7, label: '1 Week', icon: '⚡', desc: 'Quick sprint' },
    { days: 30, label: '1 Month', icon: '📅', desc: 'Build habit' },
    { days: 90, label: '3 Months', icon: '🎯', desc: 'Serious goal' },
    { days: 180, label: '6 Months', icon: '🏆', desc: 'Transformation' },
    { days: 365, label: '1 Year', icon: '🌟', desc: 'Life changing' },
  ];

  const priorities = [
    { id: 'low', label: 'Low', color: theme.success, desc: 'Nice to have' },
    { id: 'medium', label: 'Medium', color: theme.warning, desc: 'Important' },
    { id: 'high', label: 'High', color: theme.danger, desc: 'Critical' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createGoal({
        title: form.title,
        duration: parseInt(form.duration),
        category: form.category,
        description: form.description,
        priority: form.priority
      });
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create goal');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${theme.cream} 0%, ${theme.white} 100%)`,
      padding: '120px 5% 60px',
      fontFamily: "'Space Grotesk', system-ui, sans-serif",
    },
    wrapper: {
      maxWidth: '900px',
      margin: '0 auto',
    },
    header: {
      textAlign: 'center',
      marginBottom: '50px',
    },
    backLink: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      color: theme.gray,
      textDecoration: 'none',
      fontSize: '0.95rem',
      fontWeight: '600',
      marginBottom: '24px',
      transition: 'all 0.3s ease',
    },
    title: {
      fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
      fontWeight: '800',
      color: theme.black,
      letterSpacing: '-2px',
      marginBottom: '12px',
      lineHeight: '1.1',
    },
    subtitle: {
      fontSize: '1.2rem',
      color: theme.gray,
      fontWeight: '500',
    },
    
    // Progress Steps
    stepper: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '50px',
    },
    stepItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    stepNumber: {
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.1rem',
      fontWeight: '700',
      transition: 'all 0.3s ease',
    },
    stepLine: {
      width: '60px',
      height: '3px',
      borderRadius: '2px',
      transition: 'all 0.3s ease',
    },
    
    // Form Card
    formCard: {
      background: theme.white,
      borderRadius: '32px',
      padding: '50px',
      boxShadow: `0 20px 60px ${theme.shadow}`,
      border: `1px solid ${theme.lightGray}`,
    },
    stepTitle: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '8px',
      letterSpacing: '-0.5px',
    },
    stepDesc: {
      fontSize: '1.05rem',
      color: theme.gray,
      marginBottom: '40px',
    },
    
    // Input Styles
    inputGroup: {
      marginBottom: '28px',
    },
    label: {
      display: 'block',
      fontSize: '0.95rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '12px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    input: {
      width: '100%',
      padding: '18px 24px',
      borderRadius: '16px',
      border: `2px solid ${theme.lightGray}`,
      fontSize: '1.1rem',
      fontFamily: 'inherit',
      transition: 'all 0.3s ease',
      background: theme.white,
      outline: 'none',
    },
    textarea: {
      width: '100%',
      padding: '18px 24px',
      borderRadius: '16px',
      border: `2px solid ${theme.lightGray}`,
      fontSize: '1.1rem',
      fontFamily: 'inherit',
      transition: 'all 0.3s ease',
      background: theme.white,
      outline: 'none',
      minHeight: '120px',
      resize: 'vertical',
    },
    
    // Category Grid
    categoryGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px',
      marginBottom: '40px',
    },
    categoryCard: {
      padding: '28px 20px',
      borderRadius: '20px',
      border: `2px solid ${theme.lightGray}`,
      background: theme.white,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'center',
    },
    categoryIcon: {
      fontSize: '2.5rem',
      marginBottom: '12px',
    },
    categoryLabel: {
      fontSize: '1.1rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '4px',
    },
    categoryDesc: {
      fontSize: '0.85rem',
      color: theme.gray,
    },
    
    // Duration Grid
    durationGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: '16px',
      marginBottom: '40px',
    },
    durationCard: {
      padding: '24px 16px',
      borderRadius: '20px',
      border: `2px solid ${theme.lightGray}`,
      background: theme.white,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'center',
    },
    durationIcon: {
      fontSize: '2rem',
      marginBottom: '12px',
    },
    durationLabel: {
      fontSize: '1rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '4px',
    },
    durationDesc: {
      fontSize: '0.8rem',
      color: theme.gray,
    },
    
    // Priority
    priorityGrid: {
      display: 'flex',
      gap: '16px',
      marginBottom: '40px',
    },
    priorityCard: {
      flex: 1,
      padding: '24px',
      borderRadius: '16px',
      border: `2px solid ${theme.lightGray}`,
      background: theme.white,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'center',
    },
    priorityDot: {
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      margin: '0 auto 12px',
    },
    priorityLabel: {
      fontSize: '1.1rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '4px',
    },
    priorityDesc: {
      fontSize: '0.85rem',
      color: theme.gray,
    },
    
    // Buttons
    buttonGroup: {
      display: 'flex',
      gap: '16px',
      justifyContent: 'space-between',
      marginTop: '40px',
    },
    btnSecondary: {
      padding: '18px 36px',
      borderRadius: '16px',
      border: `2px solid ${theme.lightGray}`,
      background: theme.white,
      color: theme.black,
      fontSize: '1.05rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
    },
    btnPrimary: {
      padding: '18px 48px',
      borderRadius: '16px',
      border: 'none',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      color: theme.white,
      fontSize: '1.05rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      boxShadow: `0 10px 30px ${theme.orange}40`,
    },
    btnFull: {
      width: '100%',
      justifyContent: 'center',
    },
    
    // Summary
    summaryCard: {
      background: theme.lightGray,
      borderRadius: '24px',
      padding: '32px',
      marginBottom: '40px',
    },
    summaryItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 0',
      borderBottom: `1px solid ${theme.white}`,
    },
    summaryLabel: {
      fontSize: '0.95rem',
      color: theme.gray,
      fontWeight: '600',
    },
    summaryValue: {
      fontSize: '1.1rem',
      color: theme.black,
      fontWeight: '700',
    },
    
    // Tips
    tipsCard: {
      background: `linear-gradient(135deg, ${theme.orange}10, ${theme.orangeLight}15)`,
      borderRadius: '20px',
      padding: '24px',
      border: `2px solid ${theme.orange}20`,
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '40px',
    },
    tipsIcon: {
      fontSize: '2rem',
    },
    tipsText: {
      fontSize: '0.95rem',
      color: theme.orangeDark,
      fontWeight: '600',
      lineHeight: '1.6',
    },
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <>
            <h3 style={styles.stepTitle}>What's your mission? 🎯</h3>
            <p style={styles.stepDesc}>Give your goal a powerful name that inspires action</p>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Goal Title</label>
              <input
                type="text"
                placeholder="e.g., Master React & Node.js in 60 Days"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = theme.orange;
                  e.target.style.boxShadow = `0 0 0 4px ${theme.orange}20`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.lightGray;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Description (Optional)</label>
              <textarea
                placeholder="Why is this goal important to you? What will you achieve?"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                style={styles.textarea}
                onFocus={(e) => {
                  e.target.style.borderColor = theme.orange;
                  e.target.style.boxShadow = `0 0 0 4px ${theme.orange}20`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.lightGray;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={styles.tipsCard}>
              <span style={styles.tipsIcon}>💡</span>
              <p style={styles.tipsText}>Pro tip: Make it specific! "Learn Python" becomes "Build 3 Python projects in 30 days"</p>
            </div>

            <button 
              onClick={nextStep}
              disabled={!form.title}
              style={{...styles.btnPrimary, ...styles.btnFull, opacity: !form.title ? 0.5 : 1}}
            >
              <span>Continue</span>
              <span>→</span>
            </button>
          </>
        );
      
      case 2:
        return (
          <>
            <h3 style={styles.stepTitle}>Pick your arena 🏟️</h3>
            <p style={styles.stepDesc}>Which area of life are you leveling up?</p>
            
            <div style={styles.categoryGrid}>
              {categories.map(cat => (
                <div
                  key={cat.id}
                  style={{
                    ...styles.categoryCard,
                    borderColor: form.category === cat.id ? cat.color : theme.lightGray,
                    background: form.category === cat.id ? `${cat.color}10` : theme.white,
                    transform: form.category === cat.id ? 'scale(1.02)' : 'scale(1)',
                  }}
                  onClick={() => setForm({ ...form, category: cat.id })}
                  onMouseEnter={(e) => {
                    if (form.category !== cat.id) {
                      e.currentTarget.style.borderColor = cat.color;
                      e.currentTarget.style.transform = 'scale(1.02)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (form.category !== cat.id) {
                      e.currentTarget.style.borderColor = theme.lightGray;
                      e.currentTarget.style.transform = 'scale(1)';
                    }
                  }}
                >
                  <div style={styles.categoryIcon}>{cat.icon}</div>
                  <div style={{...styles.categoryLabel, color: form.category === cat.id ? cat.color : theme.black}}>
                    {cat.label}
                  </div>
                  <div style={styles.categoryDesc}>{cat.desc}</div>
                </div>
              ))}
            </div>

            <div style={styles.buttonGroup}>
              <button onClick={prevStep} style={styles.btnSecondary}>
                <span>←</span>
                <span>Back</span>
              </button>
              <button onClick={nextStep} style={styles.btnPrimary}>
                <span>Continue</span>
                <span>→</span>
              </button>
            </div>
          </>
        );
      
      case 3:
        return (
          <>
            <h3 style={styles.stepTitle}>Set your timeline ⏱️</h3>
            <p style={styles.stepDesc}>How long will you commit to this goal?</p>
            
            <div style={styles.durationGrid}>
              {durations.map(dur => (
                <div
                  key={dur.days}
                  style={{
                    ...styles.durationCard,
                    borderColor: form.duration === String(dur.days) ? theme.orange : theme.lightGray,
                    background: form.duration === String(dur.days) ? `${theme.orange}10` : theme.white,
                    transform: form.duration === String(dur.days) ? 'scale(1.05)' : 'scale(1)',
                  }}
                  onClick={() => setForm({ ...form, duration: String(dur.days) })}
                  onMouseEnter={(e) => {
                    if (form.duration !== String(dur.days)) {
                      e.currentTarget.style.borderColor = theme.orange;
                      e.currentTarget.style.transform = 'translateY(-4px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (form.duration !== String(dur.days)) {
                      e.currentTarget.style.borderColor = theme.lightGray;
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  <div style={styles.durationIcon}>{dur.icon}</div>
                  <div style={{...styles.durationLabel, color: form.duration === String(dur.days) ? theme.orange : theme.black}}>
                    {dur.label}
                  </div>
                  <div style={styles.durationDesc}>{dur.desc}</div>
                </div>
              ))}
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Or enter custom days</label>
              <input
                type="number"
                placeholder="Enter number of days"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = theme.orange;
                  e.target.style.boxShadow = `0 0 0 4px ${theme.orange}20`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.lightGray;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={styles.buttonGroup}>
              <button onClick={prevStep} style={styles.btnSecondary}>
                <span>←</span>
                <span>Back</span>
              </button>
              <button onClick={nextStep} style={styles.btnPrimary}>
                <span>Continue</span>
                <span>→</span>
              </button>
            </div>
          </>
        );
      
      case 4:
        return (
          <>
            <h3 style={styles.stepTitle}>How critical is this? 🔥</h3>
            <p style={styles.stepDesc}>Set the priority to help us optimize your daily schedule</p>
            
            <div style={styles.priorityGrid}>
              {priorities.map(pri => (
                <div
                  key={pri.id}
                  style={{
                    ...styles.priorityCard,
                    borderColor: form.priority === pri.id ? pri.color : theme.lightGray,
                    background: form.priority === pri.id ? `${pri.color}10` : theme.white,
                  }}
                  onClick={() => setForm({ ...form, priority: pri.id })}
                  onMouseEnter={(e) => {
                    if (form.priority !== pri.id) {
                      e.currentTarget.style.borderColor = pri.color;
                      e.currentTarget.style.transform = 'translateY(-4px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (form.priority !== pri.id) {
                      e.currentTarget.style.borderColor = theme.lightGray;
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  <div style={{...styles.priorityDot, background: pri.color}} />
                  <div style={styles.priorityLabel}>{pri.label}</div>
                  <div style={styles.priorityDesc}>{pri.desc}</div>
                </div>
              ))}
            </div>

            <div style={styles.summaryCard}>
              <div style={styles.summaryItem}>
                <span style={styles.summaryLabel}>Goal</span>
                <span style={styles.summaryValue}>{form.title}</span>
              </div>
              <div style={styles.summaryItem}>
                <span style={styles.summaryLabel}>Category</span>
                <span style={styles.summaryValue}>{categories.find(c => c.id === form.category)?.label}</span>
              </div>
              <div style={styles.summaryItem}>
                <span style={styles.summaryLabel}>Duration</span>
                <span style={styles.summaryValue}>{form.duration} days</span>
              </div>
              <div style={styles.summaryItem}>
                <span style={styles.summaryLabel}>Priority</span>
                <span style={styles.summaryValue}>{priorities.find(p => p.id === form.priority)?.label}</span>
              </div>
            </div>

            <div style={styles.buttonGroup}>
              <button onClick={prevStep} style={styles.btnSecondary}>
                <span>←</span>
                <span>Back</span>
              </button>
              <button 
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  ...styles.btnPrimary,
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                <span>{loading ? 'Creating...' : '🚀 Launch Goal'}</span>
              </button>
            </div>
          </>
        );
      
      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.header}>
          <Link 
            to="/dashboard" 
            style={styles.backLink}
            onMouseEnter={(e) => {
              e.target.style.color = theme.orange;
              e.target.style.transform = 'translateX(-4px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = theme.gray;
              e.target.style.transform = 'translateX(0)';
            }}
          >
            <span>←</span>
            <span>Back to Dashboard</span>
          </Link>
          <h1 style={styles.title}>Create New Goal</h1>
          <p style={styles.subtitle}>Transform your ambition into actionable daily missions</p>
        </div>

        {/* Stepper */}
        <div style={styles.stepper}>
          {[1, 2, 3, 4].map((num, idx) => (
            <div key={num} style={styles.stepItem}>
              <div style={{
                ...styles.stepNumber,
                background: step >= num ? `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})` : theme.lightGray,
                color: step >= num ? theme.white : theme.gray,
                boxShadow: step >= num ? `0 4px 15px ${theme.orange}40` : 'none',
              }}>
                {step > num ? '✓' : num}
              </div>
              {idx < 3 && (
                <div style={{
                  ...styles.stepLine,
                  background: step > num ? theme.orange : theme.lightGray,
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div style={styles.formCard}>
          {renderStep()}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
      `}</style>
    </div>
  );
}

export default CreateGoal;