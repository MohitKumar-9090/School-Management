import React from "react";
import AdminTable from "./Table";

export default function ReportTable({ rows }) {
  const columns = [
    { key: "title", label: "Report" },
    { key: "date", label: "Date" },
    { key: "status", label: "Status" },
    { key: "owner", label: "Owner" },
  ];

  return <AdminTable columns={columns} rows={rows} />;
}

