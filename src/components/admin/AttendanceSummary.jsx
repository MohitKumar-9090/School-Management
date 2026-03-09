import React from "react";

export default function AttendanceSummary({ classes }) {
  return (
    <div className="admin-attendance">
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Class</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((item) => (
              <tr key={item.className}>
                <td>{item.className}</td>
                <td>{item.present}</td>
                <td>{item.absent}</td>
                <td>{item.percent}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

