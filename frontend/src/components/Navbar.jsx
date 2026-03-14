import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import useAuth from '../hooks/useAuth.js';

function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const theme = {
    white: '#FFFFFF',
    cream: '#FFF8F3',
    orange: '#FF6B35',
    orangeLight: '#FF8C61',
    orangeDark: '#E85D04',
    black: '#1A1A1A',
    gray: '#6B7280',
    lightGray: '#F3F4F6',
    glass: 'rgba(255, 255, 255, 0.85)',
    glassBorder: 'rgba(255, 255, 255, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.08)',
  };

  const isActive = (path) => location.pathname === path;

  const styles = {
    navbar: {
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'calc(100% - 40px)',
      maxWidth: '1400px',
      background: theme.glass,
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: '24px',
      border: `1px solid ${theme.glassBorder}`,
      boxShadow: `0 8px 32px ${theme.shadow}`,
      padding: '12px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 1000,
      transition: 'all 0.3s ease',
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    logoIcon: {
      width: '44px',
      height: '44px',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      borderRadius: '14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.4rem',
      boxShadow: `0 4px 15px ${theme.orange}40`,
    },
    brand: {
      display: 'flex',
      flexDirection: 'column',
    },
    brandName: {
      fontSize: '1.3rem',
      fontWeight: '800',
      color: theme.black,
      textDecoration: 'none',
      letterSpacing: '-0.5px',
      lineHeight: '1.2',
    },
    brandTagline: {
      fontSize: '0.75rem',
      color: theme.gray,
      fontWeight: '500',
      letterSpacing: '0.5px',
    },
    navLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: theme.lightGray,
      padding: '6px',
      borderRadius: '16px',
    },
    navLink: {
      padding: '10px 20px',
      borderRadius: '12px',
      textDecoration: 'none',
      color: theme.gray,
      fontSize: '0.95rem',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden',
    },
    navLinkActive: {
      background: theme.white,
      color: theme.orangeDark,
      boxShadow: `0 2px 8px ${theme.shadow}`,
    },
    userSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    notificationBtn: {
      width: '44px',
      height: '44px',
      borderRadius: '14px',
      border: 'none',
      background: theme.lightGray,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.2rem',
      position: 'relative',
      transition: 'all 0.3s ease',
    },
    notificationBadge: {
      position: 'absolute',
      top: '8px',
      right: '8px',
      width: '8px',
      height: '8px',
      background: theme.orange,
      borderRadius: '50%',
      border: `2px solid ${theme.lightGray}`,
    },
    userProfile: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '6px 6px 6px 20px',
      background: theme.white,
      borderRadius: '50px',
      boxShadow: `0 2px 12px ${theme.shadow}`,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      border: `1px solid ${theme.lightGray}`,
    },
    userName: {
      fontSize: '0.95rem',
      fontWeight: '700',
      color: theme.black,
    },
    userRole: {
      fontSize: '0.75rem',
      color: theme.gray,
      fontWeight: '500',
    },
    avatarCircle: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: theme.white,
      fontSize: '1rem',
      fontWeight: '700',
      border: `3px solid ${theme.white}`,
      boxShadow: `0 4px 12px ${theme.orange}30`,
    },
    dropdownMenu: {
      position: 'absolute',
      top: 'calc(100% + 12px)',
      right: '0',
      background: theme.glass,
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      border: `1px solid ${theme.glassBorder}`,
      boxShadow: `0 20px 60px ${theme.shadow}`,
      padding: '12px',
      minWidth: '220px',
      opacity: 0,
      visibility: 'hidden',
      transform: 'translateY(-10px)',
      transition: 'all 0.3s ease',
    },
    dropdownItem: {
      padding: '12px 16px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: theme.black,
      textDecoration: 'none',
      fontSize: '0.95rem',
      fontWeight: '600',
      transition: 'all 0.2s ease',
      cursor: 'pointer',
    },
    logoutBtn: {
      width: '100%',
      padding: '12px 16px',
      marginTop: '8px',
      borderRadius: '12px',
      border: 'none',
      background: `${theme.orange}15`,
      color: theme.orangeDark,
      fontSize: '0.95rem',
      fontWeight: '700',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      transition: 'all 0.2s ease',
    },
    authButtons: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    btnLogin: {
      padding: '12px 24px',
      borderRadius: '12px',
      textDecoration: 'none',
      color: theme.black,
      fontSize: '0.95rem',
      fontWeight: '700',
      transition: 'all 0.3s ease',
    },
    btnSignup: {
      padding: '12px 28px',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      color: theme.white,
      borderRadius: '12px',
      textDecoration: 'none',
      fontSize: '0.95rem',
      fontWeight: '700',
      boxShadow: `0 4px 15px ${theme.orange}40`,
      transition: 'all 0.3s ease',
    },
  };

  return (
    <nav style={styles.navbar}>
      {/* Logo Section */}
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div style={styles.logoSection}>
          <div style={styles.logoIcon}>⚡</div>
          <div style={styles.brand}>
            <span style={styles.brandName}>Execution</span>
            <span style={styles.brandTagline}>TRACK YOUR GOALS</span>
          </div>
        </div>
      </Link>

      {/* Navigation Links - Only show when logged in */}
      {user && (
        <div style={styles.navLinks}>
          <Link
            to="/dashboard"
            style={{
              ...styles.navLink,
              ...(isActive('/dashboard') ? styles.navLinkActive : {}),
            }}
          >
            Dashboard
          </Link>
          <Link
            to="/create-goal"
            style={{
              ...styles.navLink,
              ...(isActive('/create-goal') ? styles.navLinkActive : {}),
            }}
          >
            New Goal
          </Link>
          <Link
            to="/analytics"
            style={{
              ...styles.navLink,
              ...(isActive('/analytics') ? styles.navLinkActive : {}),
            }}
          >
            Analytics
          </Link>
        </div>
      )}

      {/* User Section */}
      <div style={styles.userSection}>
        {user ? (
          <>
            <button 
              style={styles.notificationBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.background = theme.white;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.background = theme.lightGray;
              }}
            >
              🔔
              <span style={styles.notificationBadge} />
            </button>

            <div 
              ref={dropdownRef}
              style={{ position: 'relative' }}
            >
              <div
                style={styles.userProfile}
                onClick={() => setShowDropdown(!showDropdown)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 8px 24px ${theme.shadow}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = `0 2px 12px ${theme.shadow}`;
                }}
              >
                <div>
                  <div style={styles.userName}>{user?.name || 'User'}</div>
                  <div style={styles.userRole}>Goal Crusher</div>
                </div>
                <div style={styles.avatarCircle}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
              </div>

              {/* Dropdown Menu */}
              <div style={{
                ...styles.dropdownMenu,
                opacity: showDropdown ? 1 : 0,
                visibility: showDropdown ? 'visible' : 'hidden',
                transform: showDropdown ? 'translateY(0)' : 'translateY(-10px)',
              }}>
                <Link to="/profile" style={styles.dropdownItem}>
                  <span>👤</span>
                  <span>Profile</span>
                </Link>
                <Link to="/settings" style={styles.dropdownItem}>
                  <span>⚙️</span>
                  <span>Settings</span>
                </Link>
                <div style={{ height: '1px', background: theme.lightGray, margin: '8px 0' }} />
                <button 
                  onClick={logout}
                  style={styles.logoutBtn}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = theme.orange;
                    e.currentTarget.style.color = theme.white;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${theme.orange}15`;
                    e.currentTarget.style.color = theme.orangeDark;
                  }}
                >
                  <span>🚪</span>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div style={styles.authButtons}>
            <Link 
              to="/login" 
              style={styles.btnLogin}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.lightGray;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              Sign In
            </Link>
            <Link 
              to="/signup" 
              style={styles.btnSignup}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 8px 25px ${theme.orange}50`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 4px 15px ${theme.orange}40`;
              }}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
      `}</style>
    </nav>
  );
}

export default Navbar;