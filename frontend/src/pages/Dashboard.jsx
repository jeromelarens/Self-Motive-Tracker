import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getGoals, getTasks, updateTask } from '../services/api';
import GoalCard from '../components/GoalCard';
import TaskItem from '../components/TaskItem';
import ProgressChart from '../components/ProgressChart';

function Dashboard() {
  const [goals, setGoals] = useState([]);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalGoals: 0,
    completedTasks: 0,
    currentStreak: 12,
    weeklyProgress: 85
  });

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
    glass: 'rgba(255, 255, 255, 0.9)',
    shadow: 'rgba(0, 0, 0, 0.06)',
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    try {
      const res = await getGoals();
      setGoals(res.data);
      setStats(prev => ({ ...prev, totalGoals: res.data.length }));
      if (res.data.length > 0 && !selectedGoal) {
        selectGoal(res.data[0]);
      }
    } catch (err) {
      console.error('Failed to load goals');
    } finally {
      setLoading(false);
    }
  };

  const selectGoal = async (goal) => {
    setSelectedGoal(goal);
    try {
      const res = await getTasks(goal._id);
      setTasks(res.data);
    } catch (err) {
      console.error('Failed to load tasks');
    }
  };

  const toggleTask = async (taskId, completed) => {
    try {
      await updateTask(taskId, { completed });
      const updatedTasks = tasks.map(t => 
        t._id === taskId ? { ...t, completed } : t
      );
      setTasks(updatedTasks);
      
      const newCompletedCount = updatedTasks.filter(t => t.completed).length;
      setStats(prev => ({ ...prev, completedTasks: newCompletedCount }));
      
      if (selectedGoal) {
        setSelectedGoal({
          ...selectedGoal,
          completedTasks: newCompletedCount
        });
      }
    } catch (err) {
      alert('Failed to update task');
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercentage = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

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
    greeting: {
      fontSize: '2.5rem',
      fontWeight: '800',
      color: theme.black,
      letterSpacing: '-1px',
      lineHeight: '1.2',
    },
    greetingSub: {
      fontSize: '1.1rem',
      color: theme.gray,
      marginTop: '8px',
      fontWeight: '500',
    },
    dateBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px 24px',
      background: theme.white,
      borderRadius: '16px',
      boxShadow: `0 4px 20px ${theme.shadow}`,
    },
    dateIcon: {
      width: '48px',
      height: '48px',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      borderRadius: '14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5rem',
    },
    dateText: {
      display: 'flex',
      flexDirection: 'column',
    },
    dateDay: {
      fontSize: '0.85rem',
      color: theme.gray,
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    dateFull: {
      fontSize: '1.1rem',
      color: theme.black,
      fontWeight: '700',
    },
    
    // Stats Row
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '40px',
    },
    statCard: {
      background: theme.white,
      padding: '28px',
      borderRadius: '24px',
      boxShadow: `0 4px 20px ${theme.shadow}`,
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      border: '2px solid transparent',
    },
    statIcon: {
      width: '60px',
      height: '60px',
      borderRadius: '18px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.8rem',
    },
    statContent: {
      flex: 1,
    },
    statValue: {
      fontSize: '2.2rem',
      fontWeight: '800',
      color: theme.black,
      lineHeight: '1',
      marginBottom: '6px',
    },
    statLabel: {
      fontSize: '0.95rem',
      color: theme.gray,
      fontWeight: '600',
    },
    
    // Main Content Grid
    mainGrid: {
      display: 'grid',
      gridTemplateColumns: '380px 1fr',
      gap: '30px',
      alignItems: 'start',
    },
    
    // Sidebar - Goals
    sidebar: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    sectionCard: {
      background: theme.white,
      borderRadius: '28px',
      padding: '28px',
      boxShadow: `0 4px 24px ${theme.shadow}`,
    },
    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
    },
    sectionTitle: {
      fontSize: '1.3rem',
      fontWeight: '700',
      color: theme.black,
      letterSpacing: '-0.5px',
    },
    addButton: {
      width: '44px',
      height: '44px',
      borderRadius: '14px',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      border: 'none',
      color: theme.white,
      fontSize: '1.5rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: `0 4px 15px ${theme.orange}40`,
      transition: 'all 0.3s ease',
    },
    goalList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    goalItem: {
      padding: '20px',
      borderRadius: '20px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      border: '2px solid transparent',
      position: 'relative',
      overflow: 'hidden',
    },
    goalItemActive: {
      background: `linear-gradient(135deg, ${theme.orange}15, ${theme.orangeLight}10)`,
      borderColor: theme.orange,
    },
    goalItemInactive: {
      background: theme.lightGray,
    },
    goalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '12px',
    },
    goalTitle: {
      fontSize: '1.1rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '4px',
    },
    goalCategory: {
      fontSize: '0.8rem',
      color: theme.gray,
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    goalProgress: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    progressBar: {
      flex: 1,
      height: '8px',
      background: theme.lightGray,
      borderRadius: '4px',
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      background: `linear-gradient(90deg, ${theme.orange}, ${theme.orangeDark})`,
      borderRadius: '4px',
      transition: 'width 0.5s ease',
    },
    progressText: {
      fontSize: '0.9rem',
      fontWeight: '700',
      color: theme.orangeDark,
      minWidth: '40px',
      textAlign: 'right',
    },
    
    // Main Content - Tasks
    mainContent: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
    },
    taskHeader: {
      background: theme.white,
      borderRadius: '28px',
      padding: '32px',
      boxShadow: `0 4px 24px ${theme.shadow}`,
    },
    taskHeaderTop: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '28px',
    },
    taskTitleSection: {
      flex: 1,
    },
    taskMainTitle: {
      fontSize: '1.8rem',
      fontWeight: '800',
      color: theme.black,
      marginBottom: '8px',
      letterSpacing: '-0.5px',
    },
    taskMeta: {
      display: 'flex',
      gap: '16px',
      color: theme.gray,
      fontSize: '0.95rem',
      fontWeight: '500',
    },
    taskMetaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    bigProgress: {
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
    },
    progressCircle: {
      width: '100px',
      height: '100px',
      borderRadius: '50%',
      background: `conic-gradient(${theme.orange} ${progressPercentage * 3.6}deg, ${theme.lightGray} 0deg)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    progressCircleInner: {
      width: '80px',
      height: '80px',
      background: theme.white,
      borderRadius: '50%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    },
    progressPercent: {
      fontSize: '1.6rem',
      fontWeight: '800',
      color: theme.black,
      lineHeight: '1',
    },
    progressLabel: {
      fontSize: '0.75rem',
      color: theme.gray,
      fontWeight: '600',
    },
    streakBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px 24px',
      background: `linear-gradient(135deg, ${theme.orange}15, ${theme.orangeLight}10)`,
      borderRadius: '16px',
      border: `2px solid ${theme.orange}30`,
    },
    streakIcon: {
      fontSize: '2rem',
    },
    streakText: {
      display: 'flex',
      flexDirection: 'column',
    },
    streakNumber: {
      fontSize: '1.4rem',
      fontWeight: '800',
      color: theme.orangeDark,
      lineHeight: '1',
    },
    streakLabel: {
      fontSize: '0.85rem',
      color: theme.gray,
      fontWeight: '600',
    },
    
    // Task List
    taskList: {
      background: theme.white,
      borderRadius: '28px',
      padding: '28px',
      boxShadow: `0 4px 24px ${theme.shadow}`,
    },
    taskListHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      paddingBottom: '20px',
      borderBottom: `2px solid ${theme.lightGray}`,
    },
    taskCount: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    taskCountBadge: {
      padding: '8px 16px',
      background: theme.lightGray,
      borderRadius: '12px',
      fontSize: '0.9rem',
      fontWeight: '700',
      color: theme.black,
    },
    taskFilter: {
      display: 'flex',
      gap: '8px',
    },
    filterBtn: {
      padding: '10px 20px',
      borderRadius: '12px',
      border: 'none',
      background: theme.lightGray,
      color: theme.gray,
      fontSize: '0.9rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    filterBtnActive: {
      background: theme.orange,
      color: theme.white,
    },
    tasksContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    taskItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '20px',
      background: theme.lightGray,
      borderRadius: '16px',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      border: '2px solid transparent',
    },
    taskItemCompleted: {
      background: `${theme.success}08`,
      borderColor: `${theme.success}30`,
    },
    taskCheckbox: {
      width: '28px',
      height: '28px',
      borderRadius: '50%',
      border: `3px solid ${theme.gray}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      flexShrink: 0,
    },
    taskCheckboxCompleted: {
      background: theme.success,
      borderColor: theme.success,
      color: theme.white,
    },
    taskContent: {
      flex: 1,
    },
    taskTitle: {
      fontSize: '1.05rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '4px',
      transition: 'all 0.3s ease',
    },
    taskTitleCompleted: {
      color: theme.gray,
      textDecoration: 'line-through',
    },
    taskTime: {
      fontSize: '0.85rem',
      color: theme.gray,
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    taskPriority: {
      padding: '6px 12px',
      borderRadius: '8px',
      fontSize: '0.75rem',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    
    // Empty State
    emptyState: {
      textAlign: 'center',
      padding: '80px 40px',
      background: theme.white,
      borderRadius: '28px',
      boxShadow: `0 4px 24px ${theme.shadow}`,
    },
    emptyIcon: {
      width: '120px',
      height: '120px',
      background: theme.lightGray,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '4rem',
      margin: '0 auto 24px',
    },
    emptyTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: theme.black,
      marginBottom: '12px',
    },
    emptyText: {
      fontSize: '1.1rem',
      color: theme.gray,
      marginBottom: '24px',
    },
    emptyButton: {
      padding: '16px 32px',
      background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
      color: theme.white,
      border: 'none',
      borderRadius: '14px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      boxShadow: `0 8px 25px ${theme.orange}40`,
    },
    
    // Loading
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

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingContainer}>
          <div style={styles.spinner} />
          <p style={{ color: theme.gray, fontSize: '1.2rem', fontWeight: '600' }}>Loading your goals...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <div>
            <h1 style={styles.greeting}>Good Morning, Crusher! 👋</h1>
            <p style={styles.greetingSub}>Ready to dominate your goals today?</p>
          </div>
          <div style={styles.dateBadge}>
            <div style={styles.dateIcon}>📅</div>
            <div style={styles.dateText}>
              <span style={styles.dateDay}>Today</span>
              <span style={styles.dateFull}>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          {[
            { icon: '🎯', value: stats.totalGoals, label: 'Active Goals', color: theme.orange },
            { icon: '✅', value: stats.completedTasks, label: 'Tasks Done', color: theme.success },
            { icon: '🔥', value: stats.currentStreak, label: 'Day Streak', color: theme.warning },
            { icon: '📈', value: `${stats.weeklyProgress}%`, label: 'Weekly Progress', color: '#8B5CF6' },
          ].map((stat, i) => (
            <div 
              key={i} 
              style={styles.statCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = stat.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <div style={{...styles.statIcon, background: `${stat.color}15`}}>{stat.icon}</div>
              <div style={styles.statContent}>
                <div style={styles.statValue}>{stat.value}</div>
                <div style={styles.statLabel}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {goals.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>🚀</div>
          <h3 style={styles.emptyTitle}>No Goals Yet</h3>
          <p style={styles.emptyText}>Start your journey by creating your first goal. We'll break it down into daily tasks.</p>
          <Link to="/create-goal" style={styles.emptyButton}>
            <span>Create First Goal</span>
            <span>→</span>
          </Link>
        </div>
      ) : (
        <div style={styles.mainGrid}>
          {/* Sidebar - Goals */}
          <div style={styles.sidebar}>
            <div style={styles.sectionCard}>
              <div style={styles.sectionHeader}>
                <h3 style={styles.sectionTitle}>Your Goals</h3>
                <Link to="/create-goal">
                  <button style={styles.addButton}>+</button>
                </Link>
              </div>
              <div style={styles.goalList}>
                {goals.map(goal => {
                  const progress = goal.totalTasks ? Math.round((goal.completedTasks / goal.totalTasks) * 100) : 0;
                  const isActive = selectedGoal?._id === goal._id;
                  return (
                    <div
                      key={goal._id}
                      style={{
                        ...styles.goalItem,
                        ...(isActive ? styles.goalItemActive : styles.goalItemInactive),
                      }}
                      onClick={() => selectGoal(goal)}
                      onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.background = theme.white;
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.background = theme.lightGray;
                      }}
                    >
                      <div style={styles.goalHeader}>
                        <div>
                          <div style={styles.goalTitle}>{goal.title}</div>
                          <div style={styles.goalCategory}>Learning Goal</div>
                        </div>
                      </div>
                      <div style={styles.goalProgress}>
                        <div style={styles.progressBar}>
                          <div style={{...styles.progressFill, width: `${progress}%`}} />
                        </div>
                        <span style={styles.progressText}>{progress}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content - Tasks */}
          <div style={styles.mainContent}>
            {selectedGoal && (
              <>
                <div style={styles.taskHeader}>
                  <div style={styles.taskHeaderTop}>
                    <div style={styles.taskTitleSection}>
                      <h2 style={styles.taskMainTitle}>{selectedGoal.title}</h2>
                      <div style={styles.taskMeta}>
                        <span style={styles.taskMetaItem}>📅 {new Date(selectedGoal.startDate).toLocaleDateString()}</span>
                        <span style={styles.taskMetaItem}>⏱️ {selectedGoal.duration} days</span>
                        <span style={styles.taskMetaItem}>📝 {tasks.length} tasks</span>
                      </div>
                    </div>
                    <div style={styles.bigProgress}>
                      <div style={styles.progressCircle}>
                        <div style={styles.progressCircleInner}>
                          <span style={styles.progressPercent}>{progressPercentage}%</span>
                          <span style={styles.progressLabel}>DONE</span>
                        </div>
                      </div>
                      <div style={styles.streakBadge}>
                        <span style={styles.streakIcon}>🔥</span>
                        <div style={styles.streakText}>
                          <span style={styles.streakNumber}>12</span>
                          <span style={styles.streakLabel}>Day Streak</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={styles.taskList}>
                  <div style={styles.taskListHeader}>
                    <div style={styles.taskCount}>
                      <h3 style={{...styles.sectionTitle, margin: 0}}>Today's Missions</h3>
                      <span style={styles.taskCountBadge}>{completedCount}/{tasks.length} Done</span>
                    </div>
                    <div style={styles.taskFilter}>
                      <button style={{...styles.filterBtn, ...styles.filterBtnActive}}>All</button>
                      <button style={styles.filterBtn}>Pending</button>
                      <button style={styles.filterBtn}>Done</button>
                    </div>
                  </div>
                  
                  {tasks.length === 0 ? (
                    <p style={{ textAlign: 'center', color: theme.gray, padding: '40px' }}>No tasks for today. Enjoy your break! 🎉</p>
                  ) : (
                    <div style={styles.tasksContainer}>
                      {tasks.map(task => (
                        <div
                          key={task._id}
                          style={{
                            ...styles.taskItem,
                            ...(task.completed ? styles.taskItemCompleted : {}),
                          }}
                          onClick={() => toggleTask(task._id, !task.completed)}
                          onMouseEnter={(e) => {
                            if (!task.completed) {
                              e.currentTarget.style.background = theme.white;
                              e.currentTarget.style.boxShadow = `0 4px 12px ${theme.shadow}`;
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!task.completed) {
                              e.currentTarget.style.background = theme.lightGray;
                              e.currentTarget.style.boxShadow = 'none';
                            }
                          }}
                        >
                          <div style={{
                            ...styles.taskCheckbox,
                            ...(task.completed ? styles.taskCheckboxCompleted : {}),
                          }}>
                            {task.completed && '✓'}
                          </div>
                          <div style={styles.taskContent}>
                            <div style={{
                              ...styles.taskTitle,
                              ...(task.completed ? styles.taskTitleCompleted : {}),
                            }}>
                              {task.title}
                            </div>
                            <div style={styles.taskTime}>
                              <span>⏰</span>
                              <span>{task.scheduledTime || 'Anytime today'}</span>
                            </div>
                          </div>
                          <span style={{
                            ...styles.taskPriority,
                            background: task.priority === 'high' ? `${theme.orange}20` : `${theme.success}20`,
                            color: task.priority === 'high' ? theme.orangeDark : theme.success,
                          }}>
                            {task.priority || 'normal'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;