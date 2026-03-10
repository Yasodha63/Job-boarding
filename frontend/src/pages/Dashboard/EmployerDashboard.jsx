import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Users, Briefcase, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Textarea from '../../components/common/Textarea';
import { jobsAPI, applicationsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const EmployerDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '', company: '', location: '', salaryMin: '', salaryMax: '', jobType: 'full-time', description: '', requirements: '', benefits: ''
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const [jobsRes, statsRes] = await Promise.all([
          jobsAPI.getMyJobs(),
          applicationsAPI.getEmployerStats()
        ]);
        setJobs(jobsRes.data.jobs);
        setStats(statsRes.data.stats);
      } else if (activeTab === 'jobs') {
        const response = await jobsAPI.getMyJobs();
        setJobs(response.data.jobs);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingJob) {
        await jobsAPI.update(editingJob._id, formData);
        toast.success('Job updated successfully');
      } else {
        await jobsAPI.create(formData);
        toast.success('Job posted successfully');
      }
      setShowJobForm(false);
      setEditingJob(null);
      setFormData({ title: '', company: '', location: '', salaryMin: '', salaryMax: '', jobType: 'full-time', description: '', requirements: '', benefits: '' });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title, company: job.company, location: job.location, salaryMin: job.salaryMin || '', salaryMax: job.salaryMax || '', jobType: job.jobType, description: job.description, requirements: job.requirements || '', benefits: job.benefits || ''
    });
    setShowJobForm(true);
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    try {
      await jobsAPI.delete(jobId);
      toast.success('Job deleted successfully');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete job');
    }
  };

  const jobTypeOptions = [
    { value: 'full-time', label: 'Full Time' },
    { value: 'part-time', label: 'Part Time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'jobs', label: 'My Jobs' },
    { id: 'post', label: 'Post Job' }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold font-heading text-white mb-2">Employer Dashboard</h1>
          <p className="text-slate-400">Manage your job postings and applicants</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setShowJobForm(false); }}
              className={`px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-violet-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && stats && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Briefcase className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.totalJobs}</p>
                    <p className="text-slate-400">Total Jobs</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <TrendingUp className="text-green-400" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.activeJobs}</p>
                    <p className="text-slate-400">Active Jobs</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                    <Users className="text-violet-400" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.totalApplications}</p>
                    <p className="text-slate-400">Applications</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Clock className="text-amber-400" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.pendingApplications}</p>
                    <p className="text-slate-400">Pending</p>
                  </div>
                </div>
              </Card>
            </div>

            <h2 className="text-xl font-semibold text-white mb-4">Recent Jobs</h2>
            <div className="space-y-4">
              {jobs.slice(0, 5).map(job => (
                <Card key={job._id} className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{job.title}</h3>
                    <p className="text-sm text-slate-400">{job.company} • {job.location}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-slate-400">{job.applicationCount || 0} applicants</span>
                    <button onClick={() => handleEdit(job)} className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(job._id)} className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">My Job Postings</h2>
              <Button onClick={() => { setShowJobForm(true); setEditingJob(null); setFormData({ title: '', company: '', location: '', salaryMin: '', salaryMax: '', jobType: 'full-time', description: '', requirements: '', benefits: '' }); }}>
                <Plus size={18} /> Post New Job
              </Button>
            </div>
            <div className="space-y-4">
              {jobs.map(job => (
                <Card key={job._id} className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                      <p className="text-slate-400">{job.company} • {job.location}</p>
                      <div className="flex gap-4 mt-2 text-sm text-slate-400">
                        <span className={`badge badge-${job.jobType === 'full-time' ? 'fulltime' : job.jobType}`}>{job.jobType}</span>
                        <span>{job.applicationCount || 0} applicants</span>
                        <span>Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" onClick={() => handleEdit(job)}>
                        <Edit size={16} /> Edit
                      </Button>
                      <Button variant="danger" onClick={() => handleDelete(job._id)}>
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Post Job Tab */}
        {activeTab === 'post' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card className="p-8">
              <h2 className="text-xl font-semibold text-white mb-6">{editingJob ? 'Edit Job' : 'Post a New Job'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Job Title" name="title" value={formData.title} onChange={handleInputChange} placeholder="e.g. Senior Developer" required />
                  <Input label="Company Name" name="company" value={formData.company} onChange={handleInputChange} placeholder="e.g. Tech Corp" required />
                  <Input label="Location" name="location" value={formData.location} onChange={handleInputChange} placeholder="e.g. New York, NY" required />
                  <Select label="Job Type" name="jobType" value={formData.jobType} onChange={handleInputChange} options={jobTypeOptions} />
                  <Input label="Minimum Salary" name="salaryMin" type="number" value={formData.salaryMin} onChange={handleInputChange} placeholder="e.g. 50000" />
                  <Input label="Maximum Salary" name="salaryMax" type="number" value={formData.salaryMax} onChange={handleInputChange} placeholder="e.g. 80000" />
                </div>
                <Textarea label="Job Description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Describe the role and responsibilities..." rows={5} required />
                <Textarea label="Requirements" name="requirements" value={formData.requirements} onChange={handleInputChange} placeholder="List the required skills and qualifications..." rows={3} />
                <Textarea label="Benefits" name="benefits" value={formData.benefits} onChange={handleInputChange} placeholder="List the benefits and perks..." rows={3} />
                <div className="flex gap-4 mt-6">
                  <Button type="submit">{editingJob ? 'Update Job' : 'Post Job'}</Button>
                  <Button type="button" variant="secondary" onClick={() => { setShowJobForm(false); setEditingJob(null); }}>Cancel</Button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EmployerDashboard;
