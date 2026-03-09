import { useNavigate } from 'react-router-dom';

const Sidebar = ({ userRole, activeMenu, onMenuSelect, isMobile }) => {
  const navigate = useNavigate();

  const menuItems = {
    student: [
      { id: 'dashboard', label: 'Dashboard', icon: '📊' },
      { id: 'attendance', label: 'Attendance', icon: '📅' },
      { id: 'fees', label: 'Fees', icon: '💰' },
      { id: 'results', label: 'Results', icon: '📈' },
      { id: 'notices', label: 'Notices', icon: '📢' },
      { id: 'profile', label: 'Profile', icon: '👤' },
    ],
    teacher: [
      { id: 'dashboard', label: 'Dashboard', icon: '📊' },
      { id: 'students', label: 'Students', icon: '👥' },
      { id: 'classes', label: 'Classes', icon: '🏫' },
      { id: 'my-students', label: 'My Class', icon: '🧑‍🏫' },
      { id: 'attendance', label: 'Attendance', icon: '📅' },
      { id: 'marks', label: 'Marks', icon: '📝' },
      { id: 'notices', label: 'Notices', icon: '📢' },
      { id: 'profile', label: 'Profile', icon: '👤' },
    ],
    admin: [
      { id: 'dashboard', label: 'Dashboard', icon: '📊' },
      { id: 'students', label: 'Students', icon: '👥' },
      { id: 'teachers', label: 'Teachers', icon: '👨‍🏫' },
      { id: 'fees', label: 'Fees', icon: '💰' },
      { id: 'attendance', label: 'Attendance', icon: '📅' },
      { id: 'reports', label: 'Reports', icon: '📄' },
      { id: 'notices', label: 'Notices', icon: '📢' },
      { id: 'settings', label: 'Settings', icon: '⚙️' },
    ],
  };

  const handleMenuClick = (menuId) => {
    if (onMenuSelect) {
      onMenuSelect(menuId);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={isMobile ? { ...styles.sidebar, ...styles.sidebarMobile } : styles.sidebar}>
      <div style={isMobile ? { ...styles.menuList, ...styles.menuListMobile } : styles.menuList}>
        {menuItems[userRole]?.map((item) => (
          <div
            key={item.id}
            style={{
              ...(isMobile ? styles.menuItemMobile : styles.menuItem),
              ...(activeMenu === item.id
                ? (isMobile ? styles.menuItemActiveMobile : styles.menuItemActive)
                : {}),
            }}
            onClick={() => handleMenuClick(item.id)}
          >
            <span style={styles.menuIcon}>{item.icon}</span>
            <span style={styles.menuLabel}>{item.label}</span>
          </div>
        ))}
        <div style={styles.menuItem} onClick={handleLogout}>
          <span style={styles.menuIcon}>🚪</span>
          <span style={styles.menuLabel}>Logout</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    position: 'fixed',
    left: 0,
    top: '70px',
    bottom: '60px',
    width: '250px',
    background: '#fff',
    boxShadow: '2px 0 10px rgba(0,0,0,0.05)',
    overflowY: 'auto',
    zIndex: 999,
  },
  sidebarMobile: {
    position: 'static',
    width: '100%',
    boxShadow: 'none',
    borderBottom: '1px solid #e9edf5',
  },
  menuList: {
    padding: '20px 0',
  },
  menuListMobile: {
    padding: '10px 12px',
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(140px, 1fr))',
    gap: '8px',
  },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '15px 25px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    color: '#555',
    fontSize: '15px',
  },
  menuItemMobile: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #e6ebf2',
    background: '#fff',
    color: '#555',
    fontSize: '14px',
    cursor: 'pointer',
  },
  menuItemActive: {
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: '#fff',
    borderLeft: '4px solid #fff',
  },
  menuItemActiveMobile: {
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: '#fff',
    border: 'none',
  },
  menuIcon: {
    fontSize: '20px',
  },
  menuLabel: {
    fontWeight: '500',
  },
};

export default Sidebar;
