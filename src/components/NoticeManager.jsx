import { useState } from 'react';

const NoticeManager = ({ notices: initialNotices, onAdd, onDelete }) => {
  const [notices, setNotices] = useState(initialNotices || []);
  const [newNotice, setNewNotice] = useState({ title: '', content: '' });

  const handleAdd = () => {
    if (newNotice.title && newNotice.content) {
      const notice = {
        id: Date.now(),
        ...newNotice,
        date: new Date().toLocaleDateString(),
      };
      setNotices([...notices, notice]);
      if (onAdd) onAdd(notice);
      setNewNotice({ title: '', content: '' });
      alert('Notice added successfully!');
    }
  };

  const handleDelete = (id) => {
    setNotices(notices.filter((n) => n.id !== id));
    if (onDelete) onDelete(id);
  };

  return (
    <div>
      <div style={styles.form}>
        <h3 style={styles.formTitle}>Add New Notice</h3>
        <input
          type="text"
          placeholder="Notice Title"
          style={styles.input}
          value={newNotice.title}
          onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
        />
        <textarea
          placeholder="Notice Content"
          style={styles.textarea}
          value={newNotice.content}
          onChange={(e) => setNewNotice({ ...newNotice, content: e.target.value })}
        />
        <button style={styles.addBtn} onClick={handleAdd}>
          Add Notice
        </button>
      </div>

      <div style={styles.noticeList}>
        <h3 style={styles.listTitle}>All Notices</h3>
        {notices.map((notice) => (
          <div key={notice.id} style={styles.noticeItem}>
            <div style={styles.noticeContent}>
              <h4 style={styles.noticeTitle}>{notice.title}</h4>
              <p style={styles.noticeText}>{notice.content}</p>
              <span style={styles.noticeDate}>{notice.date}</span>
            </div>
            <button style={styles.deleteBtn} onClick={() => handleDelete(notice.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  form: {
    background: '#fff',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '30px',
  },
  formTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '15px',
    color: '#333',
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    marginBottom: '15px',
  },
  textarea: {
    width: '100%',
    padding: '12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    marginBottom: '15px',
    minHeight: '100px',
    resize: 'vertical',
  },
  addBtn: {
    padding: '12px 30px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
  },
  noticeList: {
    background: '#fff',
    padding: '20px',
    borderRadius: '8px',
  },
  listTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '20px',
    color: '#333',
  },
  noticeItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '15px',
    background: '#f9fafb',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    marginBottom: '15px',
  },
  noticeContent: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    margin: '0 0 8px 0',
  },
  noticeText: {
    fontSize: '14px',
    color: '#555',
    margin: '0 0 8px 0',
  },
  noticeDate: {
    fontSize: '12px',
    color: '#888',
  },
  deleteBtn: {
    padding: '8px 20px',
    background: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default NoticeManager;
