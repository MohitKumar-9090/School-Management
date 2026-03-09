import { useNavigate } from 'react-router-dom';

const LoginSelect = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>
        <div style={styles.logoSection}>
          <div style={styles.logo}>SA</div>
          <h1 style={styles.schoolName}>SP Anglo Academy</h1>
          <p style={styles.welcomeText}>Welcome to School Management System</p>
        </div>

        <div style={styles.buttonGroup}>
          <button style={styles.loginBtn} onClick={() => navigate('/student-login')}>
            <span style={styles.btnIcon}>👨‍🎓</span>
            <span style={styles.btnText}>Student Login</span>
          </button>
          <button style={styles.loginBtn} onClick={() => navigate('/teacher-login')}>
            <span style={styles.btnIcon}>👨‍🏫</span>
            <span style={styles.btnText}>Teacher Login</span>
          </button>
          <button style={styles.loginBtn} onClick={() => navigate('/admin-login')}>
            <span style={styles.btnIcon}>👨‍💼</span>
            <span style={styles.btnText}>Principal Login</span>
          </button>
          <button style={styles.signupBtn} onClick={() => navigate('/signup')}>
            <span style={styles.btnText}>Create Account</span>
          </button>
        </div>

        <div style={styles.schoolFooter}>
          <p style={styles.footerText}>Director: Premchandra Prasad</p>
          <p style={styles.footerText}>Principal: Parmod Pandey</p>
          <p style={styles.footerText}>Noneya Mahto Tola, East Champaran, Bihar</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  loginBox: {
    background: '#fff',
    padding: '50px',
    borderRadius: '15px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    maxWidth: '500px',
    width: '100%',
  },
  logoSection: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  logo: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '40px',
    fontWeight: 'bold',
    color: '#fff',
    margin: '0 auto 20px',
  },
  schoolName: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1e3c72',
    margin: '0 0 10px 0',
  },
  welcomeText: {
    fontSize: '16px',
    color: '#666',
    margin: 0,
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginBottom: '30px',
  },
  loginBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px',
    padding: '18px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  },
  signupBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    background: '#f3f6fb',
    color: '#1e3c72',
    border: '1px solid #d7e1f2',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
  },
  btnIcon: {
    fontSize: '28px',
  },
  btnText: {
    flex: 1,
    textAlign: 'center',
  },
  schoolFooter: {
    textAlign: 'center',
    borderTop: '1px solid #e0e0e0',
    paddingTop: '20px',
  },
  footerText: {
    fontSize: '12px',
    color: '#666',
    margin: '5px 0',
  },
};

export default LoginSelect;
