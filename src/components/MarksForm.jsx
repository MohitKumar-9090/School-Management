import { useState } from 'react';

const MarksForm = ({ students, onSave }) => {
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [marks, setMarks] = useState({});

  const subjects = ['Mathematics', 'Science', 'English', 'Hindi', 'Social Studies'];

  const handleMarksChange = (studentId, value) => {
    setMarks((prev) => ({
      ...prev,
      [studentId]: value,
    }));
  };

  const calculatePercentage = (obtained) => {
    return ((obtained / 100) * 100).toFixed(2);
  };

  const handleSave = () => {
    onSave({ subject: selectedSubject, marks });
    alert('Marks saved successfully!');
    setMarks({});
  };

  return (
    <div>
      <div style={styles.formGroup}>
        <label style={styles.label}>Select Subject:</label>
        <select
          style={styles.select}
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
        >
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={styles.headerCell}>Roll No</th>
            <th style={styles.headerCell}>Student Name</th>
            <th style={styles.headerCell}>Marks (Out of 100)</th>
            <th style={styles.headerCell}>Percentage</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} style={styles.dataRow}>
              <td style={styles.dataCell}>{student.rollNo}</td>
              <td style={styles.dataCell}>{student.name}</td>
              <td style={styles.dataCell}>
                <input
                  type="number"
                  min="0"
                  max="100"
                  style={styles.input}
                  value={marks[student.id] || ''}
                  onChange={(e) => handleMarksChange(student.id, e.target.value)}
                />
              </td>
              <td style={styles.dataCell}>
                {marks[student.id] ? calculatePercentage(marks[student.id]) + '%' : '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button style={styles.saveBtn} onClick={handleSave}>
        Save Marks
      </button>
    </div>
  );
};

const styles = {
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#333',
  },
  select: {
    width: '300px',
    padding: '10px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '5px',
  },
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
  input: {
    width: '100px',
    padding: '8px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '4px',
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

export default MarksForm;
