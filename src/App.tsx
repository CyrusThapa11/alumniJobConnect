import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { AlumniProvider } from '@/contexts/AlumniContext';
import LoginForm from '@/components/auth/LoginForm';
import Layout from '@/components/layout/Layout';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import Dashboard from '@/pages/Dashboard';
import AlumniDirectory from '@/components/alumni/AlumniDirectory';
import ImportAlumni from '@/components/alumni/ImportAlumni';

function AppRoutes() {
  const { state } = useAuth();

  if (true) {
    return (
      <AlumniProvider>
        <Routes>
          <Route path="/login" element={<Navigate to="/dashboard" replace />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="alumni" element={<AlumniDirectory />} />
            <Route path="verification" element={<div className="p-6"><h1 className="text-2xl font-bold">Verification Queue</h1><p className="text-gray-600 mt-2">Feature coming soon...</p></div>} />
            <Route path="import" element={<ImportAlumni />} />
            <Route path="jobs" element={<div className="p-6"><h1 className="text-2xl font-bold">Job Postings</h1><p className="text-gray-600 mt-2">Feature coming soon...</p></div>} />
            <Route path="employers" element={<div className="p-6"><h1 className="text-2xl font-bold">Employers</h1><p className="text-gray-600 mt-2">Feature coming soon...</p></div>} />
            <Route path="settings" element={<div className="p-6"><h1 className="text-2xl font-bold">Settings</h1><p className="text-gray-600 mt-2">Feature coming soon...</p></div>} />
          </Route>
        </Routes>
      </AlumniProvider>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginForm />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}