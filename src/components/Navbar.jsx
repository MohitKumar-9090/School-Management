import { useNavigate } from 'react-router-dom';
import useSchoolInfo from '../hooks/useSchoolInfo';

const Navbar = ({ userRole, isMobile }) => {
  const navigate = useNavigate();
  const { schoolInfo } = useSchoolInfo();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <nav style={isMobile ? { ...styles.navbar, ...styles.navbarMobile } : styles.navbar}>
      <div style={styles.navLeft}>
        <div style={styles.logo}>
          <div style={styles.logoCircle}>SA</div>
          <div style={styles.schoolInfo}>
            <h2 style={styles.schoolName}>{schoolInfo.schoolName}</h2>
            <p style={styles.schoolSubtext}>{schoolInfo.tagline}</p>
          </div>
        </div>
      </div>
      <div style={styles.navRight}>
        {!isMobile && (
          <div style={styles.directorInfo}>
            <p style={styles.directorLabel}>Director</p>
            <p style={styles.directorName}>Premchandra Prasad</p>
          </div>
        )}
        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '70px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 30px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    zIndex: 1000,
  },
  navbarMobile: {
    height: '60px',
    padding: '0 16px',
  },
  navLeft: {
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  logoCircle: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1e3c72',
  },
  schoolInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  schoolName: {
    color: '#fff',
    fontSize: '20px',
    fontWeight: '600',
    margin: 0,
  },
  schoolSubtext: {
    color: '#e0e7ff',
    fontSize: '12px',
    margin: 0,
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
  },
  directorInfo: {
    textAlign: 'right',
  },
  directorLabel: {
    color: '#e0e7ff',
    fontSize: '11px',
    margin: 0,
  },
  directorName: {
    color: '#fff',
    fontSize: '14px',
    fontWeight: '600',
    margin: 0,
  },
  logoutBtn: {
    padding: '8px 16px',
    background: '#fff',
    color: '#1e3c72',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.3s ease',
  },
};

export default Navbar;

