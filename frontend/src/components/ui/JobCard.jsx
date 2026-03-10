import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, DollarSign, Clock } from 'lucide-react';
import Card from '../common/Card';

const JobCard = ({ job, index = 0 }) => {
  const getJobTypeBadge = (type) => {
    const badges = {
      'full-time': { class: 'badge-fulltime', label: 'Full Time' },
      'part-time': { class: 'badge-parttime', label: 'Part Time' },
      'contract': { class: 'badge-contract', label: 'Contract' },
      'internship': { class: 'badge-internship', label: 'Internship' },
    };
    return badges[type] || badges['full-time'];
  };

  const formatSalary = (min, max) => {
    if (!min && !max) return 'Salary not specified';
    if (min && max) return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
    if (min) return `From $${min.toLocaleString()}`;
    return `Up to $${max.toLocaleString()}`;
  };

  const formatDate = (date) => {
    const now = new Date();
    const jobDate = new Date(date);
    const diffTime = Math.abs(now - jobDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const badge = getJobTypeBadge(job.jobType);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <Link to={`/jobs/${job._id}`}>
        <Card hover className="p-6">
          <div className="flex items-start gap-4">
            {/* Company Logo */}
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center flex-shrink-0">
              <Briefcase className="text-blue-400" size={24} />
            </div>

            {/* Job Info */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-white truncate">
                {job.title}
              </h3>
              <p className="text-slate-400 mb-2">{job.company}</p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className={`badge ${badge.class}`}>{badge.label}</span>
              </div>

              {/* Details */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign size={14} />
                  {formatSalary(job.salaryMin, job.salaryMax)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {formatDate(job.createdAt)}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};

export default JobCard;
