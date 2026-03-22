import React, { useEffect, useMemo, useState } from "react";

import AddJobForm from "../components/AddJobForm";
import JobList from "../components/JobList";
import StatusFilter from "../components/StatusFilter";
import { createJob, deleteJob, fetchJobs, updateJob } from "../services/jobService";

const initialForm = {
  company: "",
  position: "",
  status: "Applied",
  location: ""
};

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await fetchJobs();
        setJobs(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load jobs");
      } finally {
        setPageLoading(false);
      }
    };

    loadJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    if (filter === "All") {
      return jobs;
    }

    return jobs.filter((job) => job.status === filter);
  }, [filter, jobs]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleAddJob = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const newJob = await createJob(formData);
      setJobs((prev) => [newJob, ...prev]);
      setFormData(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add job");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const currentJob = jobs.find((job) => job._id === id);

      if (!currentJob) {
        return;
      }

      const updated = await updateJob(id, {
        company: currentJob.company,
        position: currentJob.position,
        location: currentJob.location,
        status
      });

      setJobs((prev) => prev.map((job) => (job._id === id ? updated : job)));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update job status");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteJob(id);
      setJobs((prev) => prev.filter((job) => job._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete job");
    }
  };

  return (
    <div className="dashboard-layout">
      <section className="dashboard-hero">
        <h1>Track every application in one place</h1>
        <p>Save jobs, update status, and filter your progress quickly.</p>
      </section>

      {error ? <p className="message error-message">{error}</p> : null}

      <AddJobForm
        formData={formData}
        onChange={handleChange}
        onSubmit={handleAddJob}
        loading={loading}
      />

      <StatusFilter value={filter} onChange={setFilter} />

      {pageLoading ? (
        <section className="card">
          <p>Loading jobs...</p>
        </section>
      ) : (
        <JobList jobs={filteredJobs} onStatusChange={handleStatusChange} onDelete={handleDelete} />
      )}
    </div>
  );
}

export default Dashboard;
