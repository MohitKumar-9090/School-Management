import React, { useState } from "react";

export default function AttendanceTable({ rows, onSave }) {
  const [data, setData] = useState(rows);

  const toggle = (roll) => {
    setData((prev) =>
      prev.map((row) =>
        row.roll === roll ? { ...row, present: !row.present } : row
      )
    );
  };

  const handleSave = () => {
    onSave(data);
  };

  return (
    <div className="teacher-table-block">
      <div className="teacher-table-header">
        <h3>Mark Attendance</h3>
        <button className="teacher-btn" type="button" onClick={handleSave}>
          Save Attendance
        </button>
      </div>
      <div className="teacher-table-wrapper">
        <table className="teacher-table">
          <thead>
            <tr>
              <th>Roll</th>
              <th>Name</th>
              <th>Class</th>
              <th>Present</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.roll}>
                <td>{row.roll}</td>
                <td>{row.name}</td>
                <td>{row.class}</td>
                <td>
                  <label className="teacher-check">
                    <input
                      type="checkbox"
                      checked={row.present}
                      onChange={() => toggle(row.roll)}
                    />
                    <span>{row.present ? "Present" : "Absent"}</span>
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

