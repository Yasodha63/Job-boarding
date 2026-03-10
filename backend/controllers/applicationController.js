const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (Candidate only)
exports.applyJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      candidate: req.user.id,
      job: jobId
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }

    // Get user's resume
    const user = await User.findById(req.user.id);

    // Create application
    const application = await Application.create({
      candidate: req.user.id,
      job: jobId,
      resume: user.resume || '',
      coverLetter: coverLetter || ''
    });

    // Update job's applicants array
    await Job.findByIdAndUpdate(jobId, {
      $push: { applicants: application._id }
    });

    res.status(201).json({
      success: true,
      application,
      message: 'Application submitted successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get candidate's applications
// @route   GET /api/applications/my
// @access  Private (Candidate only)
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.user.id })
      .populate({
        path: 'job',
        populate: {
          path: 'employer',
          select: 'name email'
        }
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      applications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get applicants for a job
// @route   GET /api/applications/job/:jobId
// @access  Private (Employer only)
exports.getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check ownership
    if (job.employer.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view applicants'
      });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('candidate', 'name email phone location skills resume bio')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      applications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private (Employer only)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findById(req.params.id)
      .populate('job');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check ownership (employer must own the job)
    if (application.job.employer.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this application'
      });
    }

    application.status = status;
    await application.save();

    res.json({
      success: true,
      application,
      message: `Application ${status} successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get application stats for employer
// @route   GET /api/applications/employer/stats
// @access  Private (Employer only)
exports.getEmployerStats = async (req, res) => {
  try {
    // Get all jobs for this employer
    const jobs = await Job.find({ employer: req.user.id });
    const jobIds = jobs.map(job => job._id);

    // Get all applications for these jobs
    const totalApplications = await Application.countDocuments({ job: { $in: jobIds } });
    const pendingApplications = await Application.countDocuments({ 
      job: { $in: jobIds },
      status: 'pending' 
    });
    const acceptedApplications = await Application.countDocuments({ 
      job: { $in: jobIds },
      status: 'accepted' 
    });
    const rejectedApplications = await Application.countDocuments({ 
      job: { $in: jobIds },
      status: 'rejected' 
    });

    res.json({
      success: true,
      stats: {
        totalJobs: jobs.length,
        activeJobs: jobs.filter(j => j.isActive).length,
        totalApplications,
        pendingApplications,
        acceptedApplications,
        rejectedApplications
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get application stats for candidate
// @route   GET /api/applications/candidate/stats
// @access  Private (Candidate only)
exports.getCandidateStats = async (req, res) => {
  try {
    const totalApplications = await Application.countDocuments({ candidate: req.user.id });
    const pendingApplications = await Application.countDocuments({ 
      candidate: req.user.id,
      status: 'pending' 
    });
    const acceptedApplications = await Application.countDocuments({ 
      candidate: req.user.id,
      status: 'accepted' 
    });
    const rejectedApplications = await Application.countDocuments({ 
      candidate: req.user.id,
      status: 'rejected' 
    });

    res.json({
      success: true,
      stats: {
        totalApplications,
        pendingApplications,
        acceptedApplications,
        rejectedApplications
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
