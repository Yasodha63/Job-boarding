
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Users, Zap, Shield, FileText, ArrowRight, Briefcase, MapPin, DollarSign } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import JobCard from '../../components/ui/JobCard';
import { JobCardSkeleton } from '../../components/common/Skeleton';
import { jobsAPI } from '../../services/api';

const HomePage = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchFeaturedJobs();
  }, []);

  const fetchFeaturedJobs = async () => {
    try {
      const response = await jobsAPI.getFeatured();
      setFeaturedJobs(response.data.jobs);
    } catch (error) {
      console.error('Error fetching featured jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Smart Matching',
      description: 'Our AI-powered algorithm matches you with the perfect job opportunities based on your skills and preferences.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Instant Notifications',
      description: 'Get real-time alerts when new jobs matching your profile are posted. Never miss an opportunity.'
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Easy Apply',
      description: 'Apply to multiple jobs with one click. Our streamlined process saves you time and effort.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Verified Companies',
      description: 'All employers are verified to ensure a safe and trustworthy job search experience.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gray-50">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-blue-100 border border-blue-200 rounded-full text-blue-600 text-sm font-medium mb-6">
              🚀 Find Your Dream Job Today
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-heading mb-6"
          >
            <span className="text-gray-900">Discover </span>
            <span className="gradient-text">Better Opportunities</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-10"
          >
            Connect with top companies and find the perfect role that matches your skills and aspirations. Your career journey starts here.
          </motion.p>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-3xl mx-auto mb-10"
          >
            <div className="glass-card p-2 flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-xl px-4">
                <Search className="text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-transparent border-none outline-none text-gray-900 placeholder-gray-400 w-full py-3"
                />
              </div>
              <Link to={`/jobs?search=${searchTerm}`}>
                <Button className="w-full md:w-auto">
                  Search Jobs
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16"
          >
            <div>
              <p className="text-3xl md:text-4xl font-bold text-gray-900">10K+</p>
              <p className="text-gray-500">Active Jobs</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-gray-900">5K+</p>
              <p className="text-gray-500">Companies</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold text-gray-900">50K+</p>
              <p className="text-gray-500">Candidates</p>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-gray-300 flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-gray-400 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold font-heading text-gray-900 mb-2">
                Featured Opportunities
              </h2>
              <p className="text-gray-500">
                Explore the latest job openings from top companies
              </p>
            </div>
            <Link to="/jobs">
              <Button variant="secondary" className="hidden md:flex">
                View All Jobs
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              Array(3).fill(0).map((_, i) => <JobCardSkeleton key={i} />)
            ) : (
              featuredJobs.map((job, index) => (
                <JobCard key={job._id} job={job} index={index} />
              ))
            )}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/jobs">
              <Button variant="secondary">
                View All Jobs
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
              Why Choose CareerConnect?
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              We make job hunting and recruiting easier with our powerful platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 text-center h-full">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center text-blue-600">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-violet-50 to-cyan-50" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
                Ready to Take the Next Step?
              </h2>
              <p className="text-gray-500 max-w-2xl mx-auto mb-8">
                Join thousands of professionals who found their dream jobs through CareerConnect. 
                Post a job today and find the perfect candidate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/candidate-register">
                  <Button>
                    Find Jobs
                    <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/employee-register">
                  <Button variant="secondary">
                    Post a Job (Employer)
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

