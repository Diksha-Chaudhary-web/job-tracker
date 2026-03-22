import React from "react";

function StatusFilter({ value, onChange }) {
  return (
    <div className="filter-bar">
      <label htmlFor="statusFilter">Filter by status</label>
      <select id="statusFilter" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="All">All</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
  );
}

export default StatusFilter;
