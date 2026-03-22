const express = require("express");

const protect = require("../middleware/authMiddleware");
const {
  addJob,
  getJobs,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

const router = express.Router();

// Protected job routes.
router.post("/", protect, addJob);
router.get("/", protect, getJobs);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;
