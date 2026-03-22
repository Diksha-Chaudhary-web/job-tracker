import React from "react";

function AddJobForm({ formData, onChange, onSubmit, loading }) {
  return (
    <section className="card">
      <h3>Add New Job</h3>

      <form onSubmit={onSubmit} className="job-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              value={formData.company}
              onChange={onChange}
              placeholder="Google"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="position">Position</label>
            <input
              id="position"
              name="position"
              type="text"
              value={formData.position}
              onChange={onChange}
              placeholder="Frontend Developer"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={formData.status} onChange={onChange}>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={onChange}
              placeholder="Remote"
            />
          </div>
        </div>

        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? "Saving..." : "Add Job"}
        </button>
      </form>
    </section>
  );
}

export default AddJobForm;
