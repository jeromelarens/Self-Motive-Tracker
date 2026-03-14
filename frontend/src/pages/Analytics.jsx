import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [error, setError] = useState('');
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
    purple: '#8B5CF6',
    blue: '#3B82F6',
    shadow: 'rgba(0, 0, 0, 0.06)',
  };

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  // Create axios instance with auth header
  const api = axios.create({
    baseURL: API_URL,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  // Add auth token to every request
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Handle 401 errors globally
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
      return Promise.reject(error);
    }
  );

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: theme.cream,
      padding: '120px 5% 60px',
      fontFamily: "'Space Grotesk', system-ui, sans-serif",
    },
    header: {
      marginBottom: '40px',
    },
    headerTop: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: '30px',
    },
    title: {
      fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
      fontWeight: '800',
      color: theme.black,
      letterSpacing: '-2px',
      lineHeight: '1.1',
    },
    subtitle: {
      fontSize: '1.2rem',
      color: theme.gray,
      marginTop: '8px',
      fontWeight: '500',
    },
    periodSelector: {
      display: 'flex',
      gap: '8px',
      background: theme.white,
      padding: '6px',
      borderRadius: '16px',
      boxShadow: `0 4px 20px ${theme.shadow}`,
    },
    periodBtn: {
      padding: '12px 24px',
      borderRadius: '12px',
      border: 'none',
      background: 'transparent',
      color: theme.gray,
      fontSize: '0.95rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    periodBtnActive: {
      background: theme.orange,
      color: theme.white,
      boxShadow: `0 4px 15px ${theme.orange}40`,
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '24px',
      marginBottom: '40px',
    },
    statCard: {
      background: theme.white,
      padding: '32px',
      borderRadius: '24px',
      boxShadow: `0 4px 24px ${theme.shadow}`,
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
    },
    statIcon: {
      width: '60px',
      height: '60px',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.8rem',
      marginBottom: '20px',
    },
    statContent: {
      flex: 1,
    },
    statValue: {
      fontSize: '2.8rem',
      fontWeight: '800',
      color: theme.black,
      lineHeight: '1',
      marginBottom: '8px',
    },
    statLabel: {
      fontSize: '1rem',
      color: theme.gray,
      fontWeight: '600',
    },
    statChange: {
      position: 'absolute',
      top: '24px',
      right: '24px',
      padding: '8px 16px',
      borderRadius: '10px',
      fontSize: '0.9rem',
      fontWeight: '700',
    },
    mainGrid: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: '30px',
      marginBottom: '30px',
    },
    chartCard: {
      background: theme.white,
      borderRadius: '28px',
      padding: '32px',
      boxShadow: `0 4px 24px ${theme.shadow}`,
    },
    chartHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
    },
    chartTitle: {
      fontSize: '1.4rem',
      fontWeight: '700',
      color: theme.black,
    },
    chartLegend: {
      display: 'flex',
      gap: '20px',
    },
    legendItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '0.9rem',
      color: theme.gray,
      fontWeight: '600',
    },
    legendDot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
    },
    barChart: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      height: '250px',
      gap: '16px',
      padding: '20px 0',
    },
    barGroup: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '12px',
    },
    barWrapper: {
      width: '100%',
      height: '200px',
      background: theme.lightGray,
      borderRadius: '12px',
      position: 'relative',
      overflow: 'hidden',
    },
    bar: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      borderRadius: '12px',
      transition: 'all 0.5s ease',
    },
    barLabel: {
      fontSize: '0.9rem',
      fontWeight: '700',
      color: theme.gray,
    },
    barValue: {
      position: 'absolute',
      top: '-25px',
      left: '50%',
      transform: 'translateX(-50%)',
      fontSize: '0.85rem',
      fontWeight: '700',
      color: theme.black,
    },
    sideCards: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    sideCard: {
      background: theme.white,
      borderRadius: '24px',
      padding: '28px',
      boxShadow: `0 4px 24px ${theme.shadow}`,
    },
    sideCardTitle: {
      fontSize: '1.2rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    categoryList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    categoryItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    categoryIcon: {
      width: '44px',
      height: '44px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.3rem',
    },
    categoryInfo: {
      flex: 1,
    },
    categoryName: {
      fontSize: '1rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '4px',
    },
    categoryBar: {
      height: '8px',
      background: theme.lightGray,
      borderRadius: '4px',
      overflow: 'hidden',
    },
    categoryFill: {
      height: '100%',
      borderRadius: '4px',
      transition: 'width 0.5s ease',
    },
    categoryPercent: {
      fontSize: '1.1rem',
      fontWeight: '800',
      color: theme.black,
    },
    streakCard: {
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      borderRadius: '24px',
      padding: '32px',
      color: theme.white,
      position: 'relative',
      overflow: 'hidden',
    },
    streakHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '24px',
    },
    streakTitle: {
      fontSize: '1.2rem',
      fontWeight: '700',
      opacity: 0.9,
    },
    streakIcon: {
      fontSize: '3rem',
    },
    streakNumber: {
      fontSize: '4rem',
      fontWeight: '800',
      lineHeight: '1',
      marginBottom: '8px',
    },
    streakLabel: {
      fontSize: '1.1rem',
      opacity: 0.9,
      marginBottom: '24px',
    },
    streakGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: '8px',
    },
    streakDay: {
      aspectRatio: '1',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.8rem',
      fontWeight: '700',
    },
    tableCard: {
      background: theme.white,
      borderRadius: '28px',
      padding: '32px',
      boxShadow: `0 4px 24px ${theme.shadow}`,
    },
    tableHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
    },
    tableTitle: {
      fontSize: '1.4rem',
      fontWeight: '700',
      color: theme.black,
    },
    viewAllBtn: {
      padding: '10px 20px',
      borderRadius: '12px',
      border: 'none',
      background: theme.lightGray,
      color: theme.black,
      fontSize: '0.9rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    loadingContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      gap: '20px',
    },
    spinner: {
      width: '60px',
      height: '60px',
      border: `4px solid ${theme.lightGray}`,
      borderTopColor: theme.orange,
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    },
  };

  useEffect(() => {
    fetchAnalytics();
  }, [selectedPeriod]);

  const fetchAnalytics = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/analytics/dashboard');
      setData(response.data);
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Session expired. Please login again.');
      } else {
        setError(err.response?.data?.message || 'Failed to load analytics data');
      }
      console.error('Analytics fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingContainer}>
          <div style={styles.spinner} />
          <p style={{ color: theme.gray, fontSize: '1.2rem', fontWeight: '600' }}>
            Loading analytics...
          </p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: 'center', padding: '60px' }}>
          <p style={{ color: theme.danger, fontSize: '1.2rem', marginBottom: '20px' }}>
            {error}
          </p>
          <button 
            onClick={() => navigate('/login')}
            style={{
              padding: '12px 24px',
              background: theme.orange,
              color: theme.white,
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '700',
              marginRight: '10px'
            }}
          >
            Go to Login
          </button>
          <button 
            onClick={fetchAnalytics}
            style={{
              padding: '12px 24px',
              background: theme.lightGray,
              color: theme.black,
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '700'
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { overview, weeklyData, categoryData, recentActivity } = data;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <div>
            <h1 style={styles.title}>Analytics Dashboard 📊</h1>
            <p style={styles.subtitle}>Track your progress, analyze patterns, crush your goals</p>
          </div>
          <div style={styles.periodSelector}>
            {['week', 'month', 'year'].map((period) => (
              <button
                key={period}
                style={{
                  ...styles.periodBtn,
                  ...(selectedPeriod === period ? styles.periodBtnActive : {}),
                }}
                onClick={() => setSelectedPeriod(period)}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.statsGrid}>
          {[
            { 
              icon: '🎯', 
              value: overview?.completionRate ?? 0, 
              suffix: '%', 
              label: 'Completion Rate', 
              change: '+12%',
              changeColor: theme.success,
              iconBg: `${theme.orange}15` 
            },
            { 
              icon: '✅', 
              value: overview?.completedTasks ?? 0, 
              suffix: '', 
              label: 'Tasks Done', 
              change: `of ${overview?.totalTasks ?? 0}`,
              changeColor: theme.success,
              iconBg: `${theme.success}15` 
            },
            { 
              icon: '🔥', 
              value: overview?.currentStreak ?? 0, 
              suffix: '', 
              label: 'Day Streak', 
              change: `Best: ${overview?.bestStreak ?? 0}`,
              changeColor: theme.warning,
              iconBg: `${theme.warning}15` 
            },
            { 
              icon: '📈', 
              value: overview?.activeGoals ?? 0, 
              suffix: '', 
              label: 'Active Goals', 
              change: `${overview?.completedGoals ?? 0} done`,
              changeColor: theme.purple,
              iconBg: `${theme.purple}15` 
            },
          ].map((stat, i) => (
            <div 
              key={i} 
              style={styles.statCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = `0 12px 40px ${theme.shadow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 4px 24px ${theme.shadow}`;
              }}
            >
              <div style={{...styles.statIcon, background: stat.iconBg}}>{stat.icon}</div>
              <div style={styles.statContent}>
                <div style={styles.statValue}>{stat.value}{stat.suffix}</div>
                <div style={styles.statLabel}>{stat.label}</div>
              </div>
              <div style={{...styles.statChange, background: `${stat.changeColor}15`, color: stat.changeColor}}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.mainGrid}>
        <div style={styles.chartCard}>
          <div style={styles.chartHeader}>
            <h3 style={styles.chartTitle}>Weekly Performance</h3>
            <div style={styles.chartLegend}>
              <div style={styles.legendItem}>
                <div style={{...styles.legendDot, background: theme.orange}} />
                <span>Completed</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.legendDot, background: theme.lightGray}} />
                <span>Total</span>
              </div>
            </div>
          </div>
          
          <div style={styles.barChart}>
            {(weeklyData || []).map((data, i) => {
              const completedHeight = data.total > 0 ? (data.completed / data.total) * 100 : 0;
              return (
                <div key={i} style={styles.barGroup}>
                  <div style={styles.barWrapper}>
                    <div 
                      style={{
                        ...styles.bar,
                        height: `${completedHeight}%`,
                        background: `linear-gradient(180deg, ${theme.orange}, ${theme.orangeDark})`,
                      }}
                    >
                      {data.completed > 0 && <span style={styles.barValue}>{data.completed}</span>}
                    </div>
                  </div>
                  <span style={styles.barLabel}>{data.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={styles.sideCards}>
          <div style={styles.sideCard}>
            <h3 style={styles.sideCardTitle}>
              <span>📊</span>
              <span>By Category</span>
            </h3>
            <div style={styles.categoryList}>
              {(categoryData || []).map((cat, i) => {
                const categoryIcons = {
                  learning: '📚',
                  fitness: '💪',
                  career: '🚀',
                  personal: '🌱',
                  creative: '🎨',
                  finance: '💰',
                  default: '📋'
                };
                const colors = {
                  learning: theme.purple,
                  fitness: theme.success,
                  career: theme.warning,
                  personal: theme.blue,
                  creative: '#06B6D4',
                  finance: '#84CC16',
                  default: theme.gray
                };
                const icon = categoryIcons[cat.name] || categoryIcons.default;
                const color = colors[cat.name] || colors.default;
                
                return (
                  <div key={i} style={styles.categoryItem}>
                    <div style={{...styles.categoryIcon, background: `${color}15`}}>
                      <span style={{color}}>{icon}</span>
                    </div>
                    <div style={styles.categoryInfo}>
                      <div style={styles.categoryName}>
                        {cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}
                      </div>
                      <div style={styles.categoryBar}>
                        <div 
                          style={{
                            ...styles.categoryFill,
                            width: `${cat.total > 0 ? (cat.completed / cat.total) * 100 : 0}%`,
                            background: color,
                          }}
                        />
                      </div>
                    </div>
                    <span style={{...styles.categoryPercent, color}}>
                      {cat.total > 0 ? Math.round((cat.completed / cat.total) * 100) : 0}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={styles.streakCard}>
            <div style={styles.streakHeader}>
              <span style={styles.streakTitle}>Current Streak</span>
              <span style={styles.streakIcon}>🔥</span>
            </div>
            <div style={styles.streakNumber}>{overview?.currentStreak ?? 0}</div>
            <div style={styles.streakLabel}>days crushing goals</div>
            <div style={styles.streakGrid}>
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                <div 
                  key={i}
                  style={{
                    ...styles.streakDay,
                    background: i < Math.min(overview?.currentStreak ?? 0, 7) ? `${theme.white}30` : `${theme.white}10`,
                    color: theme.white,
                  }}
                >
                  ✓
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={styles.tableCard}>
        <div style={styles.tableHeader}>
          <h3 style={styles.tableTitle}>Recent Activity</h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {(recentActivity || []).slice(0, 5).map((activity, i) => (
            <div 
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '16px 20px',
                background: theme.lightGray,
                borderRadius: '16px',
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: activity.type === 'task_completed' ? `${theme.success}15` : `${theme.orange}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
              }}>
                {activity.type === 'task_completed' ? '✅' : '🎯'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '700', color: theme.black }}>
                  {activity.type === 'task_completed' ? 'Completed a task' : 'Updated goal progress'}
                </div>
                <div style={{ fontSize: '0.9rem', color: theme.gray }}>
                  {new Date(activity.date).toLocaleDateString()} at {new Date(activity.date).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
      `}</style>
    </div>
  );
}

export default Analytics;