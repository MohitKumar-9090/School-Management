const Card = ({ title, children, style }) => {
  return (
    <div style={{ ...styles.card, ...style }}>
      {title && <h3 style={styles.cardTitle}>{title}</h3>}
      <div style={styles.cardContent}>{children}</div>
    </div>
  );
};

const styles = {
  card: {
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    padding: '20px',
    marginBottom: '20px',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '15px',
    color: '#333',
    borderBottom: '2px solid #1e3c72',
    paddingBottom: '10px',
  },
  cardContent: {
    fontSize: '14px',
    color: '#555',
  },
};

export default Card;
