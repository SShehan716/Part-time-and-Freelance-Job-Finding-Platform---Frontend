import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';
import JobListPage from './pages/JobListPage';

const Home = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const Dashboard = lazy(() => import('./pages/DashboardPage'));
const JobDetail = lazy(() => import('./pages/JobDetailPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));

const NotFound = lazy(() => import('./pages/NotFound'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const PublisherDashboard = lazy(() => import('./pages/PublisherDashboard'));
const JobFormPage = lazy(() => import('./pages/JobFormPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const RegisterPublisherPage = lazy(() => import('./pages/RegisterPublisherPage'));
const RegisterFreelancerPage = lazy(() => import('./pages/RegisterFreelancerPage'));
const EmployerSubscriptionPage = lazy(() => import('./pages/EmployerSubscriptionPage'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected routes with layout */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Dashboard />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobs"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <JobListPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobs/:id"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <JobDetail />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <ProfilePage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/publisher"
            element={
              <ProtectedRoute roles={["publisher", "admin"]}>
                <AppLayout>
                  <PublisherDashboard />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/publisher/jobs/new"
            element={
              <ProtectedRoute roles={["publisher", "admin"]}>
                <AppLayout>
                  <JobFormPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/publisher/jobs/:id/edit"
            element={
              <ProtectedRoute roles={["publisher", "admin"]}>
                <AppLayout>
                  <JobFormPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AppLayout>
                  <AdminDashboard />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <WishlistPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route path="/register/publisher/*" element={<RegisterPublisherPage />} />
          <Route path="/register/freelancer" element={<RegisterFreelancerPage />} />
          <Route path="/register/employer-subscription" element={<EmployerSubscriptionPage />} />

          {/* Not found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
