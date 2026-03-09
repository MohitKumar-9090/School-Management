import React, { useMemo, useState } from "react";

export default function MarksForm({ subjects, rows, onSave }) {
  const [selected, setSelected] = useState(subjects[0]);
  const [marks, setMarks] = useState(rows);

  const totalPercent = useMemo(() => {
    const total = marks.reduce((sum, item) => sum + Number(item.marks || 0), 0);
    return Math.round((total / marks.length) * 100) / 100;
  }, [marks]);

  const updateMarks = (roll, value) => {
    setMarks((prev) =>
      prev.map((row) => (row.roll === roll ? { ...row, marks: value } : row))
    );
  };

  const handleSave = () => {
    onSave({ subject: selected, marks });
  };

  return (
    <div className="teacher-table-block">
      <div className="teacher-table-header">
        <div className="teacher-form-row">
          <label className="teacher-label">Subject</label>
          <select
            className="teacher-select"
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
        <button className="teacher-btn" type="button" onClick={handleSave}>
          Save Marks
        </button>
      </div>
      <div className="teacher-table-wrapper">
        <table className="teacher-table">
          <thead>
            <tr>
              <th>Roll</th>
              <th>Name</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((row) => (
              <tr key={row.roll}>
                <td>{row.roll}</td>
                <td>{row.name}</td>
                <td>
                  <input
                    type="number"
                    className="teacher-input"
                    value={row.marks}
                    onChange={(event) => updateMarks(row.roll, event.target.value)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="teacher-percent">
        <span>Auto Percentage</span>
        <strong>{totalPercent}%</strong>
      </div>
    </div>
  );
}

