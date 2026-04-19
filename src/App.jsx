import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import './index.css';

// Lazy loading pages for performance
const Login = React.lazy(() => import('./pages/Login/Login.jsx'));
const PantryInput = React.lazy(() => import('./pages/PantryInput/PantryInput.jsx'));
const DinerSpin = React.lazy(() => import('./pages/DinerSpin/DinerSpin.jsx'));
const ResultCard = React.lazy(() => import('./pages/ResultCard/ResultCard.jsx'));
const RecipeView = React.lazy(() => import('./pages/RecipeView/RecipeView.jsx'));
const Cookbook = React.lazy(() => import('./pages/Cookbook/Cookbook.jsx'));

// Route guard: redirects unauthenticated users to login
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading h-screen flex items-center justify-center bg-background text-primary uppercase font-headline animate-pulse">Loading Diner...</div>;
  return user ? children : <Navigate to="/" replace />;
};

function App() {
  return (
    <Router>
      <div className="app-shell">
        <React.Suspense fallback={<div className="loading h-screen flex items-center justify-center bg-background text-primary uppercase font-headline animate-pulse">Loading Diner...</div>}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/pantry"   element={<ProtectedRoute><PantryInput /></ProtectedRoute>} />
            <Route path="/spin"     element={<ProtectedRoute><DinerSpin /></ProtectedRoute>} />
            <Route path="/result"   element={<ProtectedRoute><ResultCard /></ProtectedRoute>} />
            <Route path="/recipe/:id" element={<ProtectedRoute><RecipeView /></ProtectedRoute>} />
            <Route path="/cookbook" element={<ProtectedRoute><Cookbook /></ProtectedRoute>} />
            {/* Catch-all redirect to login */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </React.Suspense>
      </div>
    </Router>
  );
}

export default App;
