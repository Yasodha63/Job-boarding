
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Briefcase, Mail, Phone, Download, Check, X, Clock, FileText, RefreshCw } from 'lucide-react';
import { jobsAPI, applicationsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const ViewApplicants = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applicantsLoading, setApplicantsLoading] = useState(false);
  const [viewingApplicant, setViewingApplicant] = useState(null);
  const selectedJobRef = useRef(null);

  // Keep ref in sync with state
  useEffect(() => {
    selectedJobRef.current = selectedJob;
  }, [selectedJob]);

  useEffect(() => {
    fetchJobs();
    
    // Auto-refresh every 10 seconds to see new applicants
    const interval = setInterval(() => {
      fetchJobs();
      // Also refresh applicants for selected job
      if (selectedJobRef.current) {
        fetchApplicants(selectedJobRef.current._id);
      }
    }, 10000);
    
    return () => clearInterval(interval);
  }, []);

  // Separate effect to refresh applicants when selectedJob changes
  useEffect(() => {
    if (selectedJob) {
      fetchApplicants(selectedJob._id);
    }
  }, [selectedJob]);

  const fetchJobs = async () => {
    try {
      const response = await jobsAPI.getMyJobs();
      setJobs(response.data.jobs || []);
      if (response.data.jobs?.length > 0) {
        setSelectedJob(response.data.jobs[0]);
        fetchApplicants(response.data.jobs[0]._id);
      }
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const fetchApplicants = async (jobId) => {
    setApplicantsLoading(true);
    try {
      const response = await applicationsAPI.getJobApplicants(jobId);
      setApplicants(response.data.applications || []);
    } catch (error) {
      toast.error('Failed to fetch applicants');
    } finally {
      setApplicantsLoading(false);
    }
  };

  const handleJobChange = (job) => {
    setSelectedJob(job);
    fetchApplicants(job._id);
  };

  const handleRefresh = () => {
    fetchJobs();
    if (selectedJob) {
      fetchApplicants(selectedJob._id);
    }
  };

  const handleStatusUpdate = async (applicantId, status) => {
    try {
      await applicationsAPI.updateStatus(applicantId, status);
      toast.success(`Application ${status}`);
      setApplicants(applicants.map(app => 
        app._id === applicantId ? { ...app, status } : app
      ));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700',
      accepted: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700'
    };
    return styles[status] || styles.pending;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">View Applicants</h2>
        <p className="text-gray-500">Review applications for your job postings</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <Briefcase size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500">You haven't posted any jobs yet.</p>
        </div>
      ) : (
        <>
          {/* Job Selector */}
          <div className="bg-white rounded-2xl p-4 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <label className="block text-gray-600 text-sm mb-2 font-medium">Select Job</label>
            <select
              value={selectedJob?._id || ''}
              onChange={(e) => {
                const job = jobs.find(j => j._id === e.target.value);
                handleJobChange(job);
              }}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500"
            >
              {jobs.map(job => (
                <option key={job._id} value={job._id}>
                  {job.title} ({job.applicationCount || 0} applicants)
                </option>
              ))}
            </select>
          </div>

          {/* Applicants List */}
          <div className="bg-white rounded-2xl p-6 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                Applicants for {selectedJob?.title}
              </h3>
              <div className="flex items-center gap-3">
                <span className="text-gray-500">
                  {applicants.length} total applicants
                </span>
                <button
                  onClick={handleRefresh}
                  className="p-2 text-blue-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  title="Refresh"
                >
                  <RefreshCw size={18} />
                </button>
              </div>
            </div>

            {applicantsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : applicants.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Users size={48} className="mx-auto mb-4 opacity-50" />
                <p>No applicants for this job yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {applicants.map((applicant, index) => (
                  <motion.div
                    key={applicant._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold flex-shrink-0 shadow-md">
                      {applicant.candidate?.name?.charAt(0).toUpperCase()}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-gray-900 font-semibold">{applicant.candidate?.name}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(applicant.status)}`}>
                          {applicant.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-gray-500 text-sm mt-1">
                        <span className="flex items-center gap-1">
                          <Mail size={14} />
                          {applicant.candidate?.email}
                        </span>
                        {applicant.candidate?.phone && (
                          <span className="flex items-center gap-1">
                            <Phone size={14} />
                            {applicant.candidate.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setViewingApplicant(applicant)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="View Details"
                      >
                        <FileText size={18} />
                      </button>
                      
                      {applicant.resume && (
                        <a
                          href={`/uploads/${applicant.resume}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                          title="View Resume"
                        >
                          <Download size={18} />
                        </a>
                      )}

                      {applicant.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(applicant._id, 'accepted')}
                            className="p-2 text-green-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                            title="Accept"
                          >
                            <Check size={18} />
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(applicant._id, 'rejected')}
                            className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            title="Reject"
                          >
                            <X size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Applicant Details Modal */}
      <AnimatePresence>
        {viewingApplicant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setViewingApplicant(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl p-6 w-full max-w-lg"
              style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                  {viewingApplicant.candidate?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{viewingApplicant.candidate?.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(viewingApplicant.status)}`}>
                    {viewingApplicant.status}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail size={18} />
                  <span>{viewingApplicant.candidate?.email}</span>
                </div>
                {viewingApplicant.candidate?.phone && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone size={18} />
                    <span>{viewingApplicant.candidate.phone}</span>
                  </div>
                )}
                {viewingApplicant.candidate?.location && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Briefcase size={18} />
                    <span>{viewingApplicant.candidate.location}</span>
                  </div>
                )}
              </div>

              {viewingApplicant.coverLetter && (
                <div className="mt-6">
                  <h4 className="text-gray-900 font-semibold mb-2">Cover Letter</h4>
                  <p className="text-gray-600 text-sm">{viewingApplicant.coverLetter}</p>
                </div>
              )}

              {viewingApplicant.resume && (
                <div className="mt-6">
                  <a
                    href={`/uploads/${viewingApplicant.resume}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-all shadow-lg shadow-blue-500/25"
                  >
                    <Download size={18} />
                    View Resume
                  </a>
                </div>
              )}

              {viewingApplicant.status === 'pending' && (
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => {
                      handleStatusUpdate(viewingApplicant._id, 'accepted');
                      setViewingApplicant(null);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl transition-all"
                  >
                    <Check size={18} />
                    Accept
                  </button>
                  <button
                    onClick={() => {
                      handleStatusUpdate(viewingApplicant._id, 'rejected');
                      setViewingApplicant(null);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition-all"
                  >
                    <X size={18} />
                    Reject
                  </button>
                </div>
              )}

              <button
                onClick={() => setViewingApplicant(null)}
                className="w-full mt-4 py-3 text-gray-500 hover:text-gray-700"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ViewApplicants;

