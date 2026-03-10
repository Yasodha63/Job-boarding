
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, DollarSign, Clock, Briefcase, Filter } from 'lucide-react';
import { jobsAPI, applicationsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const CandidateBrowseJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
    fetchAppliedJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (location) params.location = location;
      if (jobType) params.jobType = jobType;
      
      const response = await jobsAPI.getAll(params);
      setJobs(response.data.jobs || []);
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const fetchAppliedJobs = async () => {
    try {
      const response = await applicationsAPI.getMy();
      const applied = response.data.applications.map(app => app.job._id);
      setAppliedJobs(applied);
    } catch (error) {
      console.error('Error fetching applied jobs');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const handleApply = async (jobId) => {
    try {
      await applicationsAPI.apply({ jobId: jobId });
      toast.success('Application submitted successfully!');
      setAppliedJobs([...appliedJobs, jobId]);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to apply for job');
    }
  };

  const formatSalary = (min, max) => {
    if (!min && !max) return 'Not specified';
    if (!max) return `$${min.toLocaleString()}+`;
    if (!min) return `Up to $${max.toLocaleString()}`;
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search jobs by title, company..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:bg-white"
            />
          </div>
          <div className="md:w-48 relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:bg-white"
            />
          </div>
          <div className="md:w-40 relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 text-gray-900 focus:outline-none focus:border-green-500 focus:bg-white appearance-none"
            >
              <option value="">All Types</option>
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-green-500/25"
          >
            Search
          </button>
        </form>
      </div>

      {/* Jobs List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <Briefcase size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500">No jobs found matching your criteria</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {jobs.map((job, index) => (
            <motion.div
              key={job._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      {job.jobType}
                    </span>
                  </div>
                  <p className="text-green-600 font-semibold mb-3">{job.company}</p>
                  
                  <div className="flex flex-wrap gap-4 text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin size={16} />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign size={16} />
                      {formatSalary(job.salaryMin, job.salaryMax)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {new Date(job.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-gray-500 text-sm line-clamp-2">{job.description}</p>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  {appliedJobs.includes(job._id) ? (
                    <button
                      disabled
                      className="px-6 py-2 bg-gray-100 text-gray-400 rounded-xl font-medium cursor-not-allowed"
                    >
                      Applied
                    </button>
                  ) : (
                    <button
                      onClick={() => handleApply(job._id)}
                      className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white px-6 py-2 rounded-xl font-medium transition-all shadow-lg shadow-green-500/25"
                    >
                      Apply Now
                    </button>
                  )}
                  <Link
                    to={`/jobs/${job._id}`}
                    className="px-6 py-2 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition-all text-center"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateBrowseJobs;

