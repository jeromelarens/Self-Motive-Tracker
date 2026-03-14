import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const theme = {
    orange: '#FF6B35',
    orangeLight: '#FF8C61',
    orangeDark: '#E85D04',
    cream: '#FFF8F3',
    white: '#FFFFFF',
    black: '#1A1A1A',
    gray: '#6B7280',
    lightGray: '#F3F4F6',
  };

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      background: theme.cream,
      fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
      overflowX: 'hidden',
      margin: 0,
      padding: 0,
    },

    // HERO SECTION - Full width asymmetric
    hero: {
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      position: 'relative',
      background: `linear-gradient(135deg, ${theme.orange} 0%, ${theme.orangeDark} 100%)`,
      overflow: 'hidden',
    },
    heroPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundImage: `radial-gradient(circle at 20% 80%, ${theme.white}15 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, ${theme.white}10 0%, transparent 50%)`,
      pointerEvents: 'none',
    },
    heroContent: {
      width: '100%',
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr',
      position: 'relative',
      zIndex: 2,
    },
    heroLeft: {
      padding: '8% 6%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      color: theme.white,
    },
    heroBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      background: `${theme.white}20`,
      backdropFilter: 'blur(20px)',
      padding: '12px 24px',
      borderRadius: '100px',
      fontSize: '0.95rem',
      fontWeight: '600',
      marginBottom: '40px',
      width: 'fit-content',
      border: `1px solid ${theme.white}30`,
      animation: 'pulse 2s infinite',
    },
    heroTitle: {
      fontSize: 'clamp(4rem, 8vw, 7rem)',
      fontWeight: '800',
      lineHeight: '0.95',
      marginBottom: '32px',
      letterSpacing: '-4px',
      textTransform: 'uppercase',
    },
    heroTitleLine2: {
      color: `${theme.white}90`,
      WebkitTextStroke: `2px ${theme.white}`,
      WebkitTextFillColor: 'transparent',
    },
    heroDesc: {
      fontSize: '1.35rem',
      lineHeight: '1.7',
      marginBottom: '48px',
      maxWidth: '600px',
      opacity: 0.95,
      fontWeight: '400',
    },
    heroCtas: {
      display: 'flex',
      gap: '20px',
      flexWrap: 'wrap',
    },
    btnPrimary: {
      padding: '20px 40px',
      background: theme.white,
      color: theme.orangeDark,
      border: 'none',
      borderRadius: '14px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden',
    },
    btnSecondary: {
      padding: '20px 40px',
      background: 'transparent',
      color: theme.white,
      border: `2px solid ${theme.white}50`,
      borderRadius: '14px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
    },
    heroRight: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '5%',
    },
    floatingCard: {
      position: 'absolute',
      background: theme.white,
      padding: '28px',
      borderRadius: '24px',
      boxShadow: '0 30px 60px rgba(0,0,0,0.2)',
      animation: 'float 6s ease-in-out infinite',
      zIndex: 10,
    },
    phoneFrame: {
      width: '340px',
      height: '680px',
      background: theme.black,
      borderRadius: '50px',
      padding: '15px',
      boxShadow: '0 60px 120px rgba(0,0,0,0.4)',
      transform: `rotateY(${mousePos.x * 0.005}deg) rotateX(${-mousePos.y * 0.005}deg)`,
      transition: 'transform 0.1s ease-out',
      position: 'relative',
      zIndex: 5,
    },
    phoneScreen: {
      width: '100%',
      height: '100%',
      background: theme.cream,
      borderRadius: '38px',
      overflow: 'hidden',
      position: 'relative',
    },
    taskItem: {
      background: theme.white,
      padding: '20px',
      borderRadius: '16px',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
      animation: 'slideInRight 0.6s ease-out forwards',
      opacity: 0,
    },

    // STATS BAR - Full width
    statsBar: {
      width: '100%',
      background: theme.black,
      padding: '60px 0',
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
    },
    statItem: {
      textAlign: 'center',
      padding: '20px',
      borderRight: `1px solid ${theme.gray}30`,
    },
    statNumber: {
      fontSize: '3.5rem',
      fontWeight: '800',
      color: theme.orange,
      lineHeight: '1',
      marginBottom: '8px',
    },
    statLabel: {
      color: theme.white,
      fontSize: '1rem',
      fontWeight: '500',
      textTransform: 'uppercase',
      letterSpacing: '2px',
    },

    // HOW IT WORKS - Full width steps
    howItWorks: {
      width: '100%',
      padding: '140px 0',
      background: theme.cream,
      position: 'relative',
    },
    sectionContainer: {
      width: '100%',
      padding: '0 6%',
    },
    sectionHeader: {
      textAlign: 'center',
      marginBottom: '100px',
    },
    sectionEyebrow: {
      fontSize: '1rem',
      fontWeight: '700',
      color: theme.orange,
      textTransform: 'uppercase',
      letterSpacing: '4px',
      marginBottom: '20px',
    },
    sectionTitle: {
      fontSize: 'clamp(3rem, 6vw, 5rem)',
      fontWeight: '800',
      color: theme.black,
      lineHeight: '1.1',
      letterSpacing: '-2px',
    },
    stepsGrid: {
      width: '100%',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '0',
      position: 'relative',
    },
    stepCard: {
      padding: '60px 50px',
      background: theme.white,
      borderRight: `2px solid ${theme.orange}20`,
      position: 'relative',
      transition: 'all 0.4s ease',
      cursor: 'pointer',
    },
    stepNumber: {
      fontSize: '8rem',
      fontWeight: '900',
      color: `${theme.orange}15`,
      position: 'absolute',
      top: '20px',
      right: '30px',
      lineHeight: '1',
    },
    stepIcon: {
      width: '70px',
      height: '70px',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2rem',
      marginBottom: '30px',
      color: theme.white,
      boxShadow: `0 20px 40px ${theme.orange}40`,
    },
    stepTitle: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '16px',
    },
    stepDesc: {
      fontSize: '1.15rem',
      color: theme.gray,
      lineHeight: '1.8',
    },

    // FEATURES GRID - Bento style full width
    featuresSection: {
      width: '100%',
      padding: '140px 0',
      background: theme.white,
    },
    bentoGrid: {
      width: '100%',
      display: 'grid',
      gridTemplateColumns: 'repeat(12, 1fr)',
      gridAutoRows: '400px',
      gap: '24px',
      padding: '0 6%',
    },
    bentoCard: {
      background: theme.cream,
      borderRadius: '32px',
      padding: '50px',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.4s ease',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    bentoCardOrange: {
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      color: theme.white,
    },
    bentoCardDark: {
      background: theme.black,
      color: theme.white,
    },
    bentoLarge: {
      gridColumn: 'span 7',
    },
    bentoMedium: {
      gridColumn: 'span 5',
    },
    bentoSmall: {
      gridColumn: 'span 4',
    },
    bentoIconLarge: {
      width: '90px',
      height: '90px',
      background: theme.white,
      borderRadius: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2.5rem',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    },
    bentoTitle: {
      fontSize: '2.2rem',
      fontWeight: '800',
      marginBottom: '16px',
      lineHeight: '1.2',
    },
    bentoDesc: {
      fontSize: '1.2rem',
      lineHeight: '1.7',
      opacity: 0.9,
    },

    // TECH STACK - Horizontal scroll full width
    techSection: {
      width: '100%',
      padding: '140px 0',
      background: theme.black,
      overflow: 'hidden',
    },
    techMarquee: {
      width: '100%',
      display: 'flex',
      gap: '40px',
      animation: 'marquee 30s linear infinite',
    },
    techCard: {
      flexShrink: 0,
      width: '300px',
      padding: '40px',
      background: `${theme.white}08`,
      border: `1px solid ${theme.white}15`,
      borderRadius: '24px',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.3s ease',
    },

    // FINAL CTA - Immersive full width
    finalCta: {
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: theme.orange,
      position: 'relative',
      overflow: 'hidden',
    },
    ctaPattern: {
      position: 'absolute',
      width: '200%',
      height: '200%',
      backgroundImage: `radial-gradient(circle, ${theme.white}10 2px, transparent 2px)`,
      backgroundSize: '50px 50px',
      transform: `translate(${-mousePos.x * 0.02}px, ${-mousePos.y * 0.02}px)`,
      transition: 'transform 0.3s ease-out',
    },
    ctaContent: {
      textAlign: 'center',
      color: theme.white,
      position: 'relative',
      zIndex: 2,
      padding: '0 6%',
      maxWidth: '1000px',
    },
    ctaTitle: {
      fontSize: 'clamp(4rem, 10vw, 8rem)',
      fontWeight: '900',
      lineHeight: '0.95',
      marginBottom: '40px',
      letterSpacing: '-4px',
    },
    ctaButtonLarge: {
      padding: '32px 64px',
      background: theme.white,
      color: theme.orangeDark,
      border: 'none',
      borderRadius: '20px',
      fontSize: '1.5rem',
      fontWeight: '800',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '16px',
      boxShadow: '0 30px 80px rgba(0,0,0,0.3)',
      transition: 'all 0.3s ease',
      marginTop: '40px',
    },
  };

  const tasks = [
    { text: 'Master React Hooks - 30 min', done: true, time: '9:00 AM' },
    { text: 'Build REST API with Node', done: true, time: '10:30 AM' },
    { text: 'MongoDB Schema Design', done: false, time: '2:00 PM' },
    { text: 'JWT Authentication Flow', done: false, time: '4:00 PM' },
  ];

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800&display=swap');
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body { width: 100%; overflow-x: hidden; }
      `}</style>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroPattern} />
        
        <div style={styles.heroContent}>
          <div style={styles.heroLeft}>
            <div style={styles.heroBadge}>
              <span>🔥</span>
              <span>Trusted by 50,000+ Students Worldwide</span>
            </div>
            
            <h1 style={styles.heroTitle}>
              CRUSH YOUR
              <br />
              <span style={styles.heroTitleLine2}>GOALS DAILY</span>
            </h1>
            
            <p style={styles.heroDesc}>
              Stop drowning in overwhelming plans. Our intelligent system breaks down your ambitious 
              learning goals into bite-sized daily missions. Execute consistently. Track ruthlessly. 
              Achieve faster.
            </p>
            
            <div style={styles.heroCtas}>
              <Link to="/signup" style={styles.btnPrimary}>
                <span>Start Crushing Goals</span>
                <span style={{fontSize: '1.3rem'}}>→</span>
              </Link>
              <Link to="/login" style={styles.btnSecondary}>
                <span>Continue Journey</span>
              </Link>
            </div>
          </div>

          <div style={styles.heroRight}>
            <div style={{...styles.floatingCard, top: '10%', left: '5%', animationDelay: '0s'}}>
              <div style={{fontSize: '2.2rem', fontWeight: '800', color: theme.orange}}>15</div>
              <div style={{color: theme.gray, fontWeight: '600'}}>Day Streak 🔥</div>
            </div>
            
            <div style={{...styles.floatingCard, bottom: '15%', right: '8%', animationDelay: '1s'}}>
              <div style={{fontSize: '2.2rem', fontWeight: '800', color: theme.orange}}>94%</div>
              <div style={{color: theme.gray, fontWeight: '600'}}>Completion Rate</div>
            </div>

            <div style={styles.phoneFrame}>
              <div style={styles.phoneScreen}>
                <div style={{padding: '30px', height: '100%'}}>
                  <div style={{marginBottom: '30px'}}>
                    <div style={{fontSize: '0.9rem', color: theme.gray, fontWeight: '600', marginBottom: '8px'}}>TODAY'S MISSIONS</div>
                    <div style={{fontSize: '1.8rem', fontWeight: '800', color: theme.black}}>4 Tasks Waiting</div>
                  </div>
                  
                  {tasks.map((task, i) => (
                    <div key={i} style={{...styles.taskItem, animationDelay: `${0.3 + i * 0.15}s`}}>
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        border: `3px solid ${task.done ? theme.orange : theme.lightGray}`,
                        background: task.done ? theme.orange : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: theme.white,
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        flexShrink: 0,
                      }}>
                        {task.done && '✓'}
                      </div>
                      <div style={{flex: 1}}>
                        <div style={{
                          fontSize: '0.95rem',
                          fontWeight: '700',
                          color: task.done ? theme.gray : theme.black,
                          textDecoration: task.done ? 'line-through' : 'none',
                          marginBottom: '4px',
                        }}>
                          {task.text}
                        </div>
                        <div style={{fontSize: '0.8rem', color: theme.gray, fontWeight: '500'}}>{task.time}</div>
                      </div>
                    </div>
                  ))}
                  
                  <div style={{
                    marginTop: '20px',
                    padding: '20px',
                    background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
                    borderRadius: '16px',
                    color: theme.white,
                    textAlign: 'center',
                  }}>
                    <div style={{fontSize: '0.9rem', fontWeight: '600', opacity: 0.9}}>Weekly Progress</div>
                    <div style={{fontSize: '1.5rem', fontWeight: '800', marginTop: '4px'}}>85% Complete</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={styles.statsBar}>
        {[
          { num: '2M+', label: 'Tasks Crushed' },
          { num: '50k+', label: 'Active Students' },
          { num: '94%', label: 'Success Rate' },
          { num: '15', label: 'Day Avg Streak' },
        ].map((stat, i) => (
          <div key={i} style={{...styles.statItem, borderRight: i === 3 ? 'none' : `1px solid ${theme.gray}30`}}>
            <div style={styles.statNumber}>{stat.num}</div>
            <div style={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section style={styles.howItWorks}>
        <div style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionEyebrow}>How It Works</div>
            <h2 style={styles.sectionTitle}>From Dream to Done<br />in 3 Steps</h2>
          </div>
          
          <div style={styles.stepsGrid}>
            {[
              { num: '01', icon: '🎯', title: 'Declare Your Mission', desc: 'Set ambitious learning goals. Want to master React in 60 days? Launch a startup? We handle the roadmap.' },
              { num: '02', icon: '⚡', title: 'Receive Daily Orders', desc: 'Wake up to precisely calculated daily missions. No guesswork. No overwhelm. Just execute.' },
              { num: '03', icon: '🏆', title: 'Build Unstoppable Momentum', desc: 'Track streaks, celebrate wins, watch your progress compound. Consistency becomes automatic.' },
            ].map((step, i) => (
              <div key={i} style={styles.stepCard}>
                <div style={styles.stepNumber}>{step.num}</div>
                <div style={styles.stepIcon}>{step.icon}</div>
                <h3 style={styles.stepTitle}>{step.title}</h3>
                <p style={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES BENTO GRID */}
      <section style={styles.featuresSection}>
        <div style={{...styles.sectionContainer, marginBottom: '80px'}}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionEyebrow}>Features</div>
            <h2 style={styles.sectionTitle}>Everything You Need<br />to Dominate</h2>
          </div>
        </div>
        
        <div style={styles.bentoGrid}>
          <div style={{...styles.bentoCard, ...styles.bentoCardOrange, ...styles.bentoLarge}}>
            <div>
              <div style={{...styles.bentoIconLarge, marginBottom: '30px'}}>🎯</div>
              <h3 style={{...styles.bentoTitle, color: theme.white}}>AI Goal Decomposition</h3>
              <p style={{...styles.bentoDesc, color: `${theme.white}90`}}>
                Our algorithm analyzes your goal timeline and automatically generates the optimal 
                daily task sequence. Machine learning adapts to your pace.
              </p>
            </div>
            <div style={{fontSize: '6rem', opacity: 0.2}}>🤖</div>
          </div>

          <div style={{...styles.bentoCard, ...styles.bentoMedium}}>
            <div style={{...styles.bentoIconLarge, background: theme.orange, color: theme.white}}>🔥</div>
            <div>
              <h3 style={styles.bentoTitle}>Streak Psychology</h3>
              <p style={styles.bentoDesc}>
                Gamified consistency tracking with flame indicators, milestone badges, and 
                social accountability. Never break the chain.
              </p>
            </div>
          </div>

          <div style={{...styles.bentoCard, ...styles.bentoMedium}}>
            <div style={{...styles.bentoIconLarge, background: theme.black, color: theme.white}}>📊</div>
            <div>
              <h3 style={styles.bentoTitle}>War Room Analytics</h3>
              <p style={styles.bentoDesc}>
                Real-time dashboards showing velocity, completion patterns, and predictive 
                completion dates. Data-driven execution.
              </p>
            </div>
          </div>

          <div style={{...styles.bentoCard, ...styles.bentoCardDark, ...styles.bentoLarge}}>
            <div>
              <div style={{...styles.bentoIconLarge, marginBottom: '30px'}}>🔐</div>
              <h3 style={{...styles.bentoTitle, color: theme.white}}>Fort Knox Security</h3>
              <p style={{...styles.bentoDesc, color: `${theme.white}90`}}>
                Military-grade JWT authentication, encrypted data storage, and zero-knowledge 
                architecture. Your goals are classified.
              </p>
            </div>
            <div style={{display: 'flex', gap: '20px', marginTop: '30px'}}>
              {['React', 'Node', 'Mongo', 'JWT'].map((tech) => (
                <span key={tech} style={{
                  padding: '10px 20px',
                  background: `${theme.white}15`,
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div style={{...styles.bentoCard, ...styles.bentoSmall}}>
            <div style={{...styles.bentoIconLarge, background: `linear-gradient(135deg, #667eea, #764ba2)`, color: theme.white}}>⚡</div>
            <h3 style={styles.bentoTitle}>Lightning Fast</h3>
            <p style={styles.bentoDesc}>Sub-100ms response times</p>
          </div>

          <div style={{...styles.bentoCard, ...styles.bentoSmall}}>
            <div style={{...styles.bentoIconLarge, background: `linear-gradient(135deg, #f093fb, #f5576c)`, color: theme.white}}>🎨</div>
            <h3 style={styles.bentoTitle}>Beautiful UI</h3>
            <p style={styles.bentoDesc}>Distraction-free design</p>
          </div>

          <div style={{...styles.bentoCard, ...styles.bentoSmall}}>
            <div style={{...styles.bentoIconLarge, background: `linear-gradient(135deg, #4facfe, #00f2fe)`, color: theme.white}}>📱</div>
            <h3 style={styles.bentoTitle}>Mobile First</h3>
            <p style={styles.bentoDesc}>Execute anywhere, anytime</p>
          </div>
        </div>
      </section>

      {/* TECH STACK MARQUEE */}
      <section style={styles.techSection}>
        <div style={{textAlign: 'center', marginBottom: '60px', padding: '0 6%'}}>
          <div style={{...styles.sectionEyebrow, color: theme.orange}}>Built With</div>
          <h2 style={{...styles.sectionTitle, color: theme.white}}>Modern Battle-Tested<br />Technology Stack</h2>
        </div>
        
        <div style={styles.techMarquee}>
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} style={{display: 'flex', gap: '40px'}}>
              {[
                { name: 'React 18', icon: '⚛️', desc: 'Concurrent Features' },
                { name: 'Node.js', icon: '🟢', desc: 'V8 Engine Power' },
                { name: 'Express', icon: '🚂', desc: 'Minimalist Framework' },
                { name: 'MongoDB', icon: '🍃', desc: 'Document Database' },
                { name: 'JWT Auth', icon: '🔐', desc: 'Stateless Security' },
                { name: 'WebSocket', icon: '🔌', desc: 'Real-time Sync' },
              ].map((tech, i) => (
                <div key={i} style={styles.techCard}>
                  <div style={{fontSize: '3rem', marginBottom: '20px'}}>{tech.icon}</div>
                  <div style={{fontSize: '1.4rem', fontWeight: '700', color: theme.white, marginBottom: '8px'}}>{tech.name}</div>
                  <div style={{color: theme.gray, fontSize: '1rem'}}>{tech.desc}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={styles.finalCta}>
        <div style={styles.ctaPattern} />
        
        <div style={styles.ctaContent}>
          <div style={{...styles.heroBadge, margin: '0 auto 40px', background: `${theme.white}20`}}>
            <span>🚀</span>
            <span>Join 50,000+ Goal Crushers Today</span>
          </div>
          
          <h2 style={styles.ctaTitle}>
            STOP PLANNING.
            <br />
            START EXECUTING.
          </h2>
          
          <p style={{fontSize: '1.5rem', opacity: 0.95, lineHeight: '1.8', marginBottom: '20px'}}>
            Your future self is watching. Make them proud.
            <br />
            The best time to start was yesterday. The second best time is now.
          </p>
          
          <Link to="/signup" style={styles.ctaButtonLarge}>
            <span>Start Your Journey</span>
            <span style={{fontSize: '1.8rem'}}>→</span>
          </Link>
          
          <p style={{marginTop: '30px', fontSize: '1.1rem', opacity: 0.8}}>
            Free forever • No credit card required • Cancel anytime
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;