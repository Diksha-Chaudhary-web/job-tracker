const Job = require("../models/Job");

// Create a new job entry for the logged-in user.
const addJob = async (req, res) => {
  try {
    const { company, position, status, location } = req.body;

    if (!company || !position) {
      return res.status(400).json({ message: "Company and position are required" });
    }

    const job = await Job.create({
      user: req.user._id,
      company,
      position,
      status,
      location
    });

    return res.status(201).json(job);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Fetch every job created by the authenticated user.
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(jobs);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Update an existing job, including the status field.
const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this job" });
    }

    job.company = req.body.company || job.company;
    job.position = req.body.position || job.position;
    job.status = req.body.status || job.status;
    job.location = req.body.location || job.location;

    const updatedJob = await job.save();

    return res.json(updatedJob);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete a job owned by the authenticated user.
const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this job" });
    }

    await job.deleteOne();

    return res.json({ message: "Job deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addJob,
  getJobs,
  updateJob,
  deleteJob
};
