
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { jobsAPI, applicationsAPI } from '../../services/api';

const StatCard = ({ icon: Icon, label, value, color, trend }) => (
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
        {trend && (
          <p className={`text-sm mt-2 font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? '+' : ''}{trend}% from last month
          </p>
        )}
      </div>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>
        <Icon size={28} className="text-white" />
      </div>
    </div>
  </motion.div>
);

const RecentApplicantCard = ({ applicant }) => (
  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold shadow-md">
      {applicant.candidate?.name?.charAt(0).toUpperCase()}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-gray-900 font-semibold truncate">{applicant.candidate?.name}</p>
      <p className="text-gray-500 text-sm truncate">{applicant.job?.title}</p>
    </div>
    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
      applicant.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
      applicant.status === 'accepted' ? 'bg-green-100 text-green-700' :
      'bg-red-100 text-red-700'
    }`}>
      {applicant.status}
    </div>
  </div>
);

const EmployeeOverview = () => {
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplicants: 0,
    pendingApplications: 0,
    acceptedApplications: 0
  });
  const [recentApplicants, setRecentApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchData();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [jobsRes, statsRes] = await Promise.all([
        jobsAPI.getMyJobs(),
        applicationsAPI.getEmployeeStats()
      ]);
      
      const jobs = jobsRes.data.jobs || [];
      const stats = statsRes.data.stats || {};
      
      setStats({
        totalJobs: jobs.length,
        totalApplicants: stats.totalApplications || 0,
        pendingApplications: stats.pendingApplications || 0,
        acceptedApplications: stats.acceptedApplications || 0
      });

      // Get recent applicants from all jobs
      const allApplicants = [];
      for (const job of jobs.slice(0, 3)) {
        try {
          const applicantsRes = await applicationsAPI.getJobApplicants(job._id);
          allApplicants.push(...applicantsRes.data.applicants.slice(0, 3));
        } catch (e) {
          console.error('Error fetching applicants for job:', job._id);
        }
      }
      setRecentApplicants(allApplicants.slice(0, 5));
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
          label="Total Jobs Posted" 
          value={stats.totalJobs}
          color="bg-gradient-to-r from-blue-500 to-blue-600"
        />
        <StatCard 
          icon={Users} 
          label="Total Applicants" 
          value={stats.totalApplicants}
          color="bg-gradient-to-r from-violet-500 to-violet-600"
        />
        <StatCard 
          icon={Clock} 
          label="Pending Applications" 
          value={stats.pendingApplications}
          color="bg-gradient-to-r from-yellow-500 to-yellow-600"
        />
        <StatCard 
          icon={CheckCircle} 
          label="Accepted Applications" 
          value={stats.acceptedApplications}
          color="bg-gradient-to-r from-green-500 to-green-600"
        />
      </div>

      {/* Recent Applicants */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 shadow-lg"
        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Applicants</h2>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : recentApplicants.length > 0 ? (
          <div className="space-y-3">
            {recentApplicants.map((applicant, index) => (
              <RecentApplicantCard key={applicant._id || index} applicant={applicant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Users size={48} className="mx-auto mb-4 opacity-50" />
            <p>No applicants yet. Post a job to get started!</p>
          </div>
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl p-6 shadow-lg"
        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
      >
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/employee/dashboard/post-job"
            className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-500 to-violet-600 rounded-xl text-white hover:from-blue-600 hover:to-violet-700 transition-all shadow-lg shadow-blue-500/25"
          >
            <Briefcase size={24} />
            <div>
              <p className="font-semibold">Post New Job</p>
              <p className="text-sm text-white/80">Create a new job listing</p>
            </div>
          </a>
          <a
            href="/employee/dashboard/manage-jobs"
            className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-100 transition-all"
          >
            <Users size={24} />
            <div>
              <p className="font-semibold">Manage Jobs</p>
              <p className="text-sm text-gray-500">Edit or delete your jobs</p>
            </div>
          </a>
          <a
            href="/employee/dashboard/applicants"
            className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-100 transition-all"
          >
            <TrendingUp size={24} />
            <div>
              <p className="font-semibold">View All Applicants</p>
              <p className="text-sm text-gray-500">Review applications</p>
            </div>
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default EmployeeOverview;

