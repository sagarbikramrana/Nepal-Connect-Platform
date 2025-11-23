import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Placeholder components for routes that will be built later
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 mountain-pattern">
    <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-4">
      <div className="w-16 h-16 bg-nepal-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-2xl">🇳🇵</span>
      </div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">{title}</h1>
      <p className="text-gray-500 mb-6">This feature is currently under development for the Nepal Connect Platform.</p>
      <a href="#/" className="text-nepal-primary font-medium hover:underline">Return Home</a>
    </div>
  </div>
);

// Component to handle Redirects for Login Modal logic if needed
const LoginRedirect = () => {
    return <Navigate to="/" replace />
}

const AppRoutes = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-900 bg-white">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/communities" element={<PlaceholderPage title="Communities" />} />
          <Route path="/events" element={<PlaceholderPage title="Events" />} />
          <Route path="/business" element={<PlaceholderPage title="Business Directory" />} />
          <Route path="/news" element={<PlaceholderPage title="News & Updates" />} />
          <Route path="/login" element={<LoginRedirect />} />
          
          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AuthProvider>
  );
};

export default App;