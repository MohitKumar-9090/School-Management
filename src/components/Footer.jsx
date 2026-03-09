const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <p style={styles.copyright}>© 2026 SP Anglo Academy</p>
        <div style={styles.footerInfo}>
          <p style={styles.infoItem}>
            <strong>Director:</strong> Premchandra Prasad
          </p>
          <p style={styles.infoItem}>
            <strong>Principal:</strong> Parmod Pandey
          </p>
          <p style={styles.infoItem}>
            <strong>Address:</strong> Noneya Mahto Tola, East Champaran, Bihar
          </p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
    zIndex: 1000,
  },
  footerContent: {
    textAlign: 'center',
    color: '#fff',
  },
  copyright: {
    margin: '0 0 5px 0',
    fontSize: '14px',
    fontWeight: '600',
  },
  footerInfo: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  infoItem: {
    margin: 0,
    fontSize: '11px',
    color: '#e0e7ff',
  },
};

export default Footer;
