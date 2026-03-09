const Table = ({ columns, data }) => {
  return (
    <div style={styles.tableContainer}>
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            {columns.map((col, index) => (
              <th key={index} style={styles.headerCell}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} style={styles.dataRow}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} style={styles.dataCell}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  tableContainer: {
    overflowX: 'auto',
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
    fontSize: '14px',
  },
  dataRow: {
    borderBottom: '1px solid #e0e0e0',
  },
  dataCell: {
    padding: '12px',
    fontSize: '14px',
    color: '#555',
  },
};

export default Table;
