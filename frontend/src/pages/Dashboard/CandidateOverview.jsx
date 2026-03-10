
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Clock, CheckCircle, XCircle, TrendingUp, ArrowRight, FileText } from 'lucide-react';
import { applicationsAPI, jobsAPI } from '../../services/api';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-2xl p-6 shadow-lg"
    style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm font-medium">{label}</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>
        <Icon size={28} className="text-white" />
      </div>
    </div>
  </motion.div>
);

const RecentJobCard = ({ job }) => (
  <Link
    to={`/jobs/${job._id}`}
    className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-green-50 transition-all border border-transparent hover:border-green-200"
  >
    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center text-white font-bold flex-shrink-0 shadow-md">
      {job.title?.charAt(0).toUpperCase()}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-gray-900 font-semibold truncate">{job.title}</p>
      <p className="text-gray-500 text-sm truncate">{job.company}</p>
    </div>
    <ArrowRight size={18} className="text-gray-400" />
  </Link>
);

const CandidateOverview = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    rejected: 0
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [applicationsRes, jobsRes] = await Promise.all([
        applicationsAPI.getMy(),
        jobsAPI.getAll({ limit: 5 })
      ]);

      const applications = applicationsRes.data.applications || [];
      
      setStats({
        total: applications.length,
        pending: applications.filter(app => app.status === 'pending').length,
        accepted: applications.filter(app => app.status === 'accepted').length,
        rejected: applications.filter(app => app.status === 'rejected').length
      });

      // Get recent jobs
      setRecentJobs(jobsRes.data.jobs || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Briefcase} 
          label="Total Applications" 
          value={stats.total}
          color="bg-gradient-to-r from-blue-500 to-blue-600"
        />
        <StatCard 
          icon={Clock} 
          label="Pending" 
          value={stats.pending}
          color="bg-gradient-to-r from-yellow-500 to-yellow-600"
        />
        <StatCard 
          icon={CheckCircle} 
          label="Accepted" 
          value={stats.accepted}
          color="bg-gradient-to-r from-green-500 to-green-600"
        />
        <StatCard 
          icon={XCircle} 
          label="Rejected" 
          value={stats.rejected}
          color="bg-gradient-to-r from-red-500 to-red-600"
        />
      </div>

      {/* Application Status */}
      {stats.total > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Application Status</h2>
          <div className="h-4 bg-gray-100 rounded-full overflow-hidden flex">
            {stats.accepted > 0 && (
              <div 
                className="bg-green-500 h-full" 
                style={{ width: `${(stats.accepted / stats.total) * 100}%` }}
              />
            )}
            {stats.pending > 0 && (
              <div 
                className="bg-yellow-500 h-full" 
                style={{ width: `${(stats.pending / stats.total) * 100}%` }}
              />
            )}
            {stats.rejected > 0 && (
              <div 
                className="bg-red-500 h-full" 
                style={{ width: `${(stats.rejected / stats.total) * 100}%` }}
              />
            )}
          </div>
          <div className="flex justify-between mt-4 text-sm font-medium">
            <span className="text-green-600">{stats.accepted} Accepted</span>
            <span className="text-yellow-600">{stats.pending} Pending</span>
            <span className="text-red-600">{stats.rejected} Rejected</span>
          </div>
        </motion.div>
      )}

      {/* Recent Jobs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl p-6 shadow-lg"
        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Latest Job Opportunities</h2>
          <Link 
            to="/candidate/dashboard/jobs" 
            className="text-green-600 hover:text-green-700 flex items-center gap-1 font-medium"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>
        
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : recentJobs.length > 0 ? (
          <div className="space-y-3">
            {recentJobs.map((job) => (
              <RecentJobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Briefcase size={48} className="mx-auto mb-4 opacity-50" />
            <p>No jobs available at the moment</p>
          </div>
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl p-6 shadow-lg"
        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/candidate/dashboard/jobs"
            className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl text-white hover:from-green-600 hover:to-teal-700 transition-all shadow-lg shadow-green-500/25"
          >
            <Briefcase size={24} />
            <div>
              <p className="font-semibold">Browse Jobs</p>
              <p className="text-sm text-white/80">Find your dream job</p>
            </div>
          </Link>
          <Link
            to="/candidate/dashboard/applications"
            className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-100 transition-all"
          >
            <FileText size={24} />
            <div>
              <p className="font-semibold">My Applications</p>
              <p className="text-sm text-gray-500">Track your applications</p>
            </div>
          </Link>
          <Link
            to="/candidate/dashboard/settings"
            className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-100 transition-all"
          >
            <TrendingUp size={24} />
            <div>
              <p className="font-semibold">Update Profile</p>
              <p className="text-sm text-gray-500">Improve your chances</p>
            </div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default CandidateOverview;

