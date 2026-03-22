import React from "react";
import JobCard from "./JobCard";

function JobList({ jobs, onStatusChange, onDelete }) {
  if (!jobs.length) {
    return (
      <section className="card">
        <h3>Your Jobs</h3>
        <p className="empty-state">No jobs found for the selected filter.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h3>Your Jobs</h3>
      <div className="job-list">
        {jobs.map((job) => (
          <JobCard
            key={job._id}
            job={job}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}

export default JobList;
