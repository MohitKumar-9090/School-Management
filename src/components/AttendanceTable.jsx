import { useState } from 'react';

const AttendanceTable = ({ students, onSave }) => {
  const [attendance, setAttendance] = useState({});

  const handleCheckbox = (studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  const handleSave = () => {
    onSave(attendance);
    alert('Attendance saved successfully!');
  };

  return (
    <div>
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={styles.headerCell}>Roll No</th>
            <th style={styles.headerCell}>Student Name</th>
            <th style={styles.headerCell}>Class</th>
            <th style={styles.headerCell}>Present</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} style={styles.dataRow}>
              <td style={styles.dataCell}>{student.rollNo}</td>
              <td style={styles.dataCell}>{student.name}</td>
              <td style={styles.dataCell}>{student.class}</td>
              <td style={styles.dataCell}>
                <input
                  type="checkbox"
                  checked={attendance[student.id] || false}
                  onChange={() => handleCheckbox(student.id)}
                  style={styles.checkbox}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button style={styles.saveBtn} onClick={handleSave}>
        Save Attendance
      </button>
    </div>
  );
};

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: '#fff',
    marginBottom: '20px',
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
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  saveBtn: {
    padding: '12px 30px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
  },
};

export default AttendanceTable;
