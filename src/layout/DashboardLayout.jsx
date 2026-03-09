import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

const DashboardLayout = ({ userRole, activeMenu, onMenuSelect, children }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={styles.container}>
      <Navbar userRole={userRole} isMobile={isMobile} />
      <Sidebar
        userRole={userRole}
        activeMenu={activeMenu}
        onMenuSelect={onMenuSelect}
        isMobile={isMobile}
      />
      <main style={isMobile ? styles.mainContentMobile : styles.mainContent}>{children}</main>
      <Footer />
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f5f7fa',
  },
  mainContent: {
    marginLeft: '250px',
    marginTop: '70px',
    marginBottom: '60px',
    padding: '30px',
    minHeight: 'calc(100vh - 130px)',
  },
  mainContentMobile: {
    marginLeft: 0,
    marginTop: '90px',
    marginBottom: '60px',
    padding: '16px',
    minHeight: 'calc(100vh - 150px)',
  },
};

export default DashboardLayout;
