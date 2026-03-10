
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, DollarSign, Clock, Briefcase, Building, Mail, Phone, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { JobDetailSkeleton } from '../../components/common/Skeleton';
import { jobsAPI, applicationsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isCandidate, user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await jobsAPI.getById(id);
      setJob(response.data.job);
    } catch (error) {
      console.error('Error fetching job:', error);
      toast.error('Job not found');
      navigate('/jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!isCandidate) {
      toast.error('Only candidates can apply for jobs');
      return;
    }

    setApplying(true);
    try {
      await applicationsAPI.apply({ jobId: id, coverLetter });
      toast.success('Application submitted successfully!');
      setShowApplyModal(false);
      setHasApplied(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  const formatSalary = (min, max) => {
    if (!min && !max) return 'Salary not specified';
    if (min && max) return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
    if (min) return `From $${min.toLocaleString()}`;
    return `Up to $${max.toLocaleString()}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getJobTypeBadge = (type) => {
    const badges = {
      'full-time': { class: 'badge-fulltime', label: 'Full Time' },
      'part-time': { class: 'badge-parttime', label: 'Part Time' },
      'contract': { class: 'badge-contract', label: 'Contract' },
      'internship': { class: 'badge-internship', label: 'Internship' },
    };
    return badges[type] || badges['full-time'];
  };

  if (loading) {
    return (
      <div className="min-h-screen py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <JobDetailSkeleton />
        </div>
      </div>
    );
  }

  if (!job) return null;

  const badge = getJobTypeBadge(job.jobType);

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            Back to Jobs
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-8" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                {/* Job Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="text-blue-600" size={32} />
                  </div>
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">{job.title}</h1>
                    <p className="text-lg text-gray-600">{job.company}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className={`badge ${badge.class}`}>{badge.label}</span>
                    </div>
                  </div>
                </div>

                {/* Job Details */}
                <div className="flex flex-wrap gap-4 mb-6 text-gray-500">
                  <span className="flex items-center gap-2">
                    <MapPin size={18} />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <DollarSign size={18} />
                    {formatSalary(job.salaryMin, job.salaryMax)}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={18} />
                    Posted {formatDate(job.createdAt)}
                  </span>
                </div>

                {/* Description */}
                <div className="prose max-w-none">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
                  <div className="text-gray-600 whitespace-pre-wrap">{job.description}</div>

                  {job.requirements && (
                    <>
                      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Requirements</h2>
                      <div className="text-gray-600 whitespace-pre-wrap">{job.requirements}</div>
                    </>
                  )}

                  {job.benefits && (
                    <>
                      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Benefits</h2>
                      <div className="text-gray-600 whitespace-pre-wrap">{job.benefits}</div>
                    </>
                  )}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6 sticky top-24" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                {/* Company Info */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center">
                      <Building className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{job.company}</h3>
                      <p className="text-sm text-gray-500">Hiring Company</p>
                    </div>
                  </div>

                  {job.employer && (
                    <div className="space-y-2 text-sm text-gray-500">
                      {job.employer.location && (
                        <p className="flex items-center gap-2">
                          <MapPin size={14} />
                          {job.employer.location}
                        </p>
                      )}
                      {job.employer.email && (
                        <p className="flex items-center gap-2">
                          <Mail size={14} />
                          {job.employer.email}
                        </p>
                      )}
                      {job.employer.phone && (
                        <p className="flex items-center gap-2">
                          <Phone size={14} />
                          {job.employer.phone}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  {hasApplied ? (
                    <Button className="w-full" disabled>
                      Already Applied
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={() => setShowApplyModal(true)}
                    >
                      Apply Now
                    </Button>
                  )}
                  <div className="flex gap-2">
                    <Button variant="secondary" className="flex-1">
                      <Share2 size={18} />
                    </Button>
                    <Button variant="secondary" className="flex-1">
                      <Bookmark size={18} />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Apply Modal */}
        {showApplyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowApplyModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full"
              style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Apply for {job.title}</h3>
              <p className="text-gray-500 mb-4">at {job.company}</p>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Letter (Optional)
                </label>
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Tell us why you're a great fit for this role..."
                  rows={4}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              {user?.resume && (
                <p className="text-sm text-green-600 mb-4">
                  ✓ Resume uploaded: {user.resume}
                </p>
              )}

              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleApply}
                  loading={applying}
                  className="flex-1"
                >
                  Submit Application
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default JobDetailsPage;

