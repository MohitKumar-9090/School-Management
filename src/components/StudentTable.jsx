import { useState } from 'react';

const StudentTable = ({ students }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Search students..."
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={styles.headerCell}>Roll No</th>
            <th style={styles.headerCell}>Name</th>
            <th style={styles.headerCell}>Class</th>
            <th style={styles.headerCell}>Contact</th>
            <th style={styles.headerCell}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id} style={styles.dataRow}>
              <td style={styles.dataCell}>{student.rollNo}</td>
              <td style={styles.dataCell}>{student.name}</td>
              <td style={styles.dataCell}>{student.class}</td>
              <td style={styles.dataCell}>{student.contact}</td>
              <td style={styles.dataCell}>
                <button style={styles.actionBtn}>View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  searchBox: {
    marginBottom: '20px',
  },
  searchInput: {
    width: '100%',
    maxWidth: '400px',
    padding: '12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '5px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: '#fff',
  },
  headerRow: {
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
  },
  headerCell: {
    padding: '12px',
    textAlign: 'left',
    color: '#fff',
    fontWeight: '600',
  },
  dataRow: {
    borderBottom: '1px solid #e0e0e0',
  },
  dataCell: {
    padding: '12px',
    fontSize: '14px',
  },
  actionBtn: {
    padding: '6px 15px',
    background: '#1e3c72',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
  },
};

export default StudentTable;
