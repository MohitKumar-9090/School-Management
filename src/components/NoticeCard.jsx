const NoticeCard = ({ title, date, content }) => {
  return (
    <div style={styles.noticeCard}>
      <div style={styles.noticeHeader}>
        <h4 style={styles.noticeTitle}>{title}</h4>
        <span style={styles.noticeDate}>{date}</span>
      </div>
      <p style={styles.noticeContent}>{content}</p>
    </div>
  );
};

const styles = {
  noticeCard: {
    background: '#f9fafb',
    border: '1px solid #e0e0e0',
    borderLeft: '4px solid #1e3c72',
    borderRadius: '6px',
    padding: '15px',
    marginBottom: '15px',
  },
  noticeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  noticeTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    margin: 0,
  },
  noticeDate: {
    fontSize: '12px',
    color: '#888',
  },
  noticeContent: {
    fontSize: '14px',
    color: '#555',
    margin: 0,
    lineHeight: '1.6',
  },
};

export default NoticeCard;
