import React, { useMemo, useState } from "react";

export default function StudentTable({ rows }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query) return rows;
    return rows.filter((row) =>
      `${row.name} ${row.roll} ${row.class}`.toLowerCase().includes(query.toLowerCase())
    );
  }, [rows, query]);

  return (
    <div className="teacher-table-block">
      <div className="teacher-table-header">
        <h3>Students</h3>
        <input
          className="teacher-input"
          placeholder="Search by name, roll, class"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div className="teacher-table-wrapper">
        <table className="teacher-table">
          <thead>
            <tr>
              <th>Roll</th>
              <th>Name</th>
              <th>Class</th>
              <th>Guardian</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.roll}>
                <td>{row.roll}</td>
                <td>{row.name}</td>
                <td>{row.class}</td>
                <td>{row.guardian}</td>
                <td>{row.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

