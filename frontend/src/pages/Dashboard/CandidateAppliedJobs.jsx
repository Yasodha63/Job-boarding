
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, DollarSign, Clock, Eye, CheckCircle, XCircle, Hourglass } from 'lucide-react';
import { applicationsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const CandidateAppliedJobs = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await applicationsAPI.getMy();
      setApplications(response.data.applications || []);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const formatSalary = (min, max) => {
    if (!min && !max) return 'Not specified';
    if (!max) return `$${min.toLocaleString()}+`;
    if (!min) return `Up to $${max.toLocaleString()}`;
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      accepted: 'bg-green-100 text-green-700 border-green-200',
      rejected: 'bg-red-100 text-red-700 border-red-200'
    };
    return styles[status] || styles.pending;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted': return <CheckCircle size={16} />;
      case 'rejected': return <XCircle size={16} />;
      default: return <Hourglass size={16} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'pending', 'accepted', 'rejected'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              filter === status
                ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-lg shadow-green-500/25'
                : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
            <span className="ml-2 text-sm opacity-80">
              ({status === 'all' ? applications.length : applications.filter(a => a.status === status).length})
            </span>
          </button>
        ))}
      </div>

      {/* Applications List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <Briefcase size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500">
            {filter === 'all' 
              ? "You haven't applied to any jobs yet" 
              : `No ${filter} applications`
            }
          </p>
          {filter === 'all' && (
            <Link to="/candidate/dashboard/jobs" className="mt-4 text-green-600 hover:text-green-700 inline-block font-medium">
              Browse Jobs
            </Link>
          )}
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredApplications.map((application, index) => (
            <motion.div
              key={application._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{application.job?.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getStatusBadge(application.status)}`}>
                      {getStatusIcon(application.status)}
                      <span>{application.status}</span>
                    </span>
                  </div>
                  <p className="text-green-600 font-semibold mb-3">{application.job?.company}</p>
                  
                  <div className="flex flex-wrap gap-4 text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin size={16} />
                      {application.job?.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign size={16} />
                      {formatSalary(application.job?.salaryMin, application.job?.salaryMax)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      Applied {new Date(application.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {application.job?.description && (
                    <p className="text-gray-500 text-sm line-clamp-2">{application.job.description}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Link
                    to={`/jobs/${application.job?._id}`}
                    className="flex items-center justify-center gap-2 px-6 py-2 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition-all"
                  >
                    <Eye size={16} />
                    View Job
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Stats Summary */}
      {applications.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <p className="text-3xl font-bold text-gray-900">{applications.length}</p>
            <p className="text-gray-500">Total Applications</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {applications.filter(a => a.status === 'pending').length}
            </p>
            <p className="text-yellow-600">Pending</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-green-600">
              {applications.filter(a => a.status === 'accepted').length}
            </p>
            <p className="text-green-600">Accepted</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CandidateAppliedJobs;

