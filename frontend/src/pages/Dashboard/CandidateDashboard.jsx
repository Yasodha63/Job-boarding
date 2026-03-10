import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, FileText, Briefcase, Clock, CheckCircle, XCircle, Upload, Save } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Textarea from '../../components/common/Textarea';
import { applicationsAPI, authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const CandidateDashboard = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    skills: user?.skills?.join(', ') || '',
    bio: user?.bio || ''
  });
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        phone: user.phone || '',
        location: user.location || '',
        skills: user.skills?.join(', ') || '',
        bio: user.bio || ''
      });
    }
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'overview' || activeTab === 'applications') {
        const [appsRes, statsRes] = await Promise.all([
          applicationsAPI.getMy(),
          applicationsAPI.getCandidateStats()
        ]);
        setApplications(appsRes.data.applications);
        setStats(statsRes.data.stats);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setUpdatingProfile(true);
    try {
      const data = {
        name: profileData.name,
        phone: profileData.phone,
        location: profileData.location,
        skills: profileData.skills.split(',').map(s => s.trim()).filter(Boolean),
        bio: profileData.bio
      };
      const response = await authAPI.updateProfile(data);
      updateUser(response.data.user);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are allowed');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    setUploadingResume(true);
    try {
      const formData = new FormData();
      formData.append('resume', file);
      const response = await authAPI.uploadResume(formData);
      updateUser(response.data.user);
      toast.success('Resume uploaded successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload resume');
    } finally {
      setUploadingResume(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { class: 'bg-amber-500/20 text-amber-400', label: 'Pending' },
      accepted: { class: 'bg-green-500/20 text-green-400', label: 'Accepted' },
      rejected: { class: 'bg-red-500/20 text-red-400', label: 'Rejected' }
    };
    return badges[status] || badges.pending;
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'applications', label: 'My Applications' },
    { id: 'profile', label: 'Profile' }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold font-heading text-white mb-2">Candidate Dashboard</h1>
          <p className="text-slate-400">Manage your applications and profile</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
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
                    <p className="text-2xl font-bold text-white">{stats.totalApplications}</p>
                    <p className="text-slate-400">Total Applications</p>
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
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="text-green-400" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.acceptedApplications}</p>
                    <p className="text-slate-400">Accepted</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                    <XCircle className="text-red-400" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stats.rejectedApplications}</p>
                    <p className="text-slate-400">Rejected</p>
                  </div>
                </div>
              </Card>
            </div>

            <h2 className="text-xl font-semibold text-white mb-4">Recent Applications</h2>
            <div className="space-y-4">
              {applications.slice(0, 5).map(app => {
                const badge = getStatusBadge(app.status);
                return (
                  <Card key={app._id} className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-white">{app.job?.title}</h3>
                      <p className="text-sm text-slate-400">{app.job?.company} • {app.job?.location}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${badge.class}`}>{badge.label}</span>
                  </Card>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-xl font-semibold text-white mb-4">My Applications</h2>
            <div className="space-y-4">
              {applications.map(app => {
                const badge = getStatusBadge(app.status);
                return (
                  <Card key={app._id} className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <Link to={`/jobs/${app.job?._id}`} className="text-lg font-semibold text-white hover:text-blue-400">
                          {app.job?.title}
                        </Link>
                        <p className="text-slate-400">{app.job?.company} • {app.job?.location}</p>
                        <div className="flex gap-4 mt-2 text-sm text-slate-400">
                          <span>Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${badge.class}`}>{badge.label}</span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Profile Form */}
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-white mb-6">Edit Profile</h2>
                <form onSubmit={handleProfileSubmit}>
                  <Input label="Full Name" name="name" value={profileData.name} onChange={handleProfileChange} placeholder="Your full name" />
                  <Input label="Email" value={user?.email} disabled className="bg-slate-800" />
                  <Input label="Phone" name="phone" value={profileData.phone} onChange={handleProfileChange} placeholder="Your phone number" />
                  <Input label="Location" name="location" value={profileData.location} onChange={handleProfileChange} placeholder="Your city" />
                  <Input label="Skills" name="skills" value={profileData.skills} onChange={handleProfileChange} placeholder="React, Node.js, Python (comma separated)" />
                  <Textarea label="Bio" name="bio" value={profileData.bio} onChange={handleProfileChange} placeholder="Tell us about yourself..." rows={4} />
                  <Button type="submit" loading={updatingProfile}>
                    <Save size={18} /> Save Changes
                  </Button>
                </form>
              </Card>

              {/* Resume Upload */}
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-white mb-6">Resume</h2>
                <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-slate-400" />
                  <p className="text-slate-400 mb-2">Upload your resume (PDF only)</p>
                  <p className="text-sm text-slate-500 mb-4">Max file size: 5MB</p>
                  {user?.resume ? (
                    <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <p className="text-green-400 text-sm">✓ Resume uploaded: {user.resume}</p>
                    </div>
                  ) : (
                    <p className="text-amber-400 text-sm mb-4">No resume uploaded</p>
                  )}
                  <label className="cursor-pointer">
                    <input type="file" accept=".pdf" onChange={handleResumeUpload} className="hidden" />
                    <Button as="span" className="cursor-pointer">
                      <Upload size={18} /> {user?.resume ? 'Update Resume' : 'Upload Resume'}
                    </Button>
                  </label>
                </div>
              </Card>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CandidateDashboard;
