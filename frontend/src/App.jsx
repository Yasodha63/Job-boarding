import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/Home/HomePage';
import JobsPage from './pages/Jobs/JobsPage';
import JobDetailsPage from './pages/Jobs/JobDetailsPage';

// Auth Pages
import EmployeeLoginPage from './pages/Auth/EmployeeLoginPage';
import CandidateLoginPage from './pages/Auth/CandidateLoginPage';
import EmployeeRegisterPage from './pages/Auth/EmployeeRegisterPage';
import CandidateRegisterPage from './pages/Auth/CandidateRegisterPage';

// Employee Dashboard
import EmployeeDashboardLayout from './pages/Dashboard/EmployeeDashboardLayout';
import EmployeeOverview from './pages/Dashboard/EmployeeOverview';
import PostJob from './pages/Dashboard/PostJob';
import ManageJobs from './pages/Dashboard/ManageJobs';
import ViewApplicants from './pages/Dashboard/ViewApplicants';
import EmployeeSettings from './pages/Dashboard/EmployeeSettings';

// Candidate Dashboard
import CandidateDashboardLayout from './pages/Dashboard/CandidateDashboardLayout';
import CandidateOverview from './pages/Dashboard/CandidateOverview';
import CandidateBrowseJobs from './pages/Dashboard/CandidateBrowseJobs';
import CandidateAppliedJobs from './pages/Dashboard/CandidateAppliedJobs';
import CandidateSettings from './pages/Dashboard/CandidateSettings';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRole }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/employee-login" replace />;
  }

  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Public Route - Redirect if already logged in
const PublicRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={user?.role === 'employee' ? '/employee/dashboard' : '/candidate/dashboard'} replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="jobs" element={<JobsPage />} />
            <Route path="jobs/:id" element={<JobDetailsPage />} />
          </Route>

          {/* Employee Auth Routes */}
          <Route path="/employee-login" element={
            <PublicRoute>
              <EmployeeLoginPage />
            </PublicRoute>
          } />
          <Route path="/employee-register" element={
            <PublicRoute>
              <EmployeeRegisterPage />
            </PublicRoute>
          } />

          {/* Candidate Auth Routes */}
          <Route path="/candidate-login" element={
            <PublicRoute>
              <CandidateLoginPage />
            </PublicRoute>
          } />
          <Route path="/candidate-register" element={
            <PublicRoute>
              <CandidateRegisterPage />
            </PublicRoute>
          } />

          {/* Employee Dashboard Routes */}
          <Route path="/employee/dashboard" element={
            <ProtectedRoute allowedRole="employee">
              <EmployeeDashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<EmployeeOverview />} />
            <Route path="post-job" element={<PostJob />} />
            <Route path="manage-jobs" element={<ManageJobs />} />
            <Route path="applicants" element={<ViewApplicants />} />
            <Route path="settings" element={<EmployeeSettings />} />
          </Route>

          {/* Candidate Dashboard Routes */}
          <Route path="/candidate/dashboard" element={
            <ProtectedRoute allowedRole="candidate">
              <CandidateDashboardLayout />
            </ProtectedRoute>
          }>
            <Route index element={<CandidateOverview />} />
            <Route path="jobs" element={<CandidateBrowseJobs />} />
            <Route path="applications" element={<CandidateAppliedJobs />} />
            <Route path="settings" element={<CandidateSettings />} />
          </Route>

          {/* Legacy Routes - Redirect to new routes */}
          <Route path="/employer/dashboard" element={<Navigate to="/employee/dashboard" replace />} />
          <Route path="/candidate/dashboard" element={<Navigate to="/candidate/dashboard" replace />} />
          <Route path="/login" element={<Navigate to="/employee-login" replace />} />
          <Route path="/register" element={<Navigate to="/employee-register" replace />} />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1e293b',
              color: '#f8fafc',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            },
            success: {
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
