import React, { useMemo, useState } from "react";

export default function FeeManager({ fees, onChange }) {
  const [form, setForm] = useState(fees);

  const remaining = useMemo(() => form.total - form.paid, [form]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onChange(form);
  };

  return (
    <div className="admin-fees">
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          className="admin-input"
          type="number"
          placeholder="Total fees"
          value={form.total}
          onChange={(event) => setForm({ ...form, total: Number(event.target.value) })}
        />
        <input
          className="admin-input"
          type="number"
          placeholder="Paid amount"
          value={form.paid}
          onChange={(event) => setForm({ ...form, paid: Number(event.target.value) })}
        />
        <input
          className="admin-input"
          type="date"
          value={form.dueDate}
          onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
        />
        <button className="admin-btn" type="submit">
          Update Fees
        </button>
      </form>

      <div className="admin-fees-summary">
        <div>
          <span>Total Fees</span>
          <strong>${form.total}</strong>
        </div>
        <div>
          <span>Paid</span>
          <strong>${form.paid}</strong>
        </div>
        <div>
          <span>Remaining</span>
          <strong>${remaining}</strong>
        </div>
        <div>
          <span>Due Date</span>
          <strong>{form.dueDate}</strong>
        </div>
      </div>
    </div>
  );
}

