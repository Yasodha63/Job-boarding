
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Briefcase, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, isEmployer, isCandidate, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Jobs', path: '/jobs' },
  ];

  const authLinks = isAuthenticated ? (
    <>
      {isEmployer && (
        <Link 
          to="/employee/dashboard" 
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>
      )}
      {isCandidate && (
        <Link 
          to="/candidate/dashboard" 
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>
      )}
      <div className="flex items-center gap-4">
        <Link 
          to="/profile" 
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
        </Link>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <LogOut size={18} />
        </button>
      </div>
    </>
  ) : (
    <>
      <Link to="/login" className="text-gray-600 hover:text-gray-900 transition-colors">
        Login
      </Link>
      <Link 
        to="/register" 
        className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-violet-600 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all"
      >
        Sign Up
      </Link>
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 flex items-center justify-center">
              <Briefcase className="text-white" size={22} />
            </div>
            <span className="text-xl font-bold font-heading">
              <span className="text-gray-900">Career</span>
              <span className="text-blue-500">Connect</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
            {authLinks}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-600 hover:text-gray-900"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-600 hover:text-gray-900 transition-colors py-2"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-gray-200" />
              {isAuthenticated ? (
                <>
                  {isEmployer && (
                    <Link
                      to="/employee/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="block text-gray-600 hover:text-gray-900 py-2"
                    >
                      Employee Dashboard
                    </Link>
                  )}
                  {isCandidate && (
                    <Link
                      to="/candidate/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="block text-gray-600 hover:text-gray-900 py-2"
                    >
                      Candidate Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block text-gray-600 hover:text-gray-900 py-2 w-full text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block text-gray-600 hover:text-gray-900 py-2"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="block text-blue-500 hover:text-blue-600 py-2"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

