const express = require('express');
const router = express.Router();
const { 
  applyJob, 
  getMyApplications, 
  getJobApplicants, 
  updateApplicationStatus,
  getEmployerStats,
  getCandidateStats
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

// Candidate routes
router.get('/candidate/stats', protect, authorize('candidate'), getCandidateStats);
router.get('/my', protect, authorize('candidate'), getMyApplications);
router.post('/', protect, authorize('candidate'), applyJob);

// Employee routes
router.get('/employer/stats', protect, authorize('employee'), getEmployerStats);
router.get('/job/:jobId', protect, authorize('employee'), getJobApplicants);
router.put('/:id/status', protect, authorize('employee'), updateApplicationStatus);

module.exports = router;
