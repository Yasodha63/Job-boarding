const express = require('express');
const router = express.Router();
const { 
  getJobs, 
  getJob, 
  createJob, 
  updateJob, 
  deleteJob, 
  getMyJobs,
  getFeaturedJobs 
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

router.get('/featured', getFeaturedJobs);
router.get('/employer/my-jobs', protect, authorize('employee'), getMyJobs);
router.get('/:id', getJob);
router.get('/', getJobs);

// Protected routes - Employee only
router.post('/', protect, authorize('employee'), createJob);
router.put('/:id', protect, authorize('employee'), updateJob);
router.delete('/:id', protect, authorize('employee'), deleteJob);

module.exports = router;
