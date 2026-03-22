import React from "react";

function JobCard({ job, onStatusChange, onDelete }) {
  return (
    <article className="job-card">
      <div className="job-card-top">
        <div>
          <h4>{job.position}</h4>
          <p className="job-company">{job.company}</p>
        </div>
        <span className={`status-badge status-${job.status.toLowerCase()}`}>{job.status}</span>
      </div>

      <p className="job-meta">Location: {job.location || "Not provided"}</p>

      <div className="job-actions">
        <select
          value={job.status}
          onChange={(e) => onStatusChange(job._id, e.target.value)}
          className="status-select"
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="button" className="danger-button" onClick={() => onDelete(job._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default JobCard;
