import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Marketplace from './components/Marketplace';
import Navbar from './components/Navbar';
import AppuluBot from './components/AppuluBot';

function PrivateRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return (
        <div className="h-screen flex items-center justify-center text-gray-400">
            Loading...
        </div>
    );
    return user ? children : <Navigate to="/login" />;
}

export default function App() {
    const { user } = useAuth();
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path="/marketplace" element={<PrivateRoute><Marketplace /></PrivateRoute>} />
            </Routes>
            {/* Appulu AI Bot — shown only when logged in */}
            {user && <AppuluBot />}
        </Router>
    );
}
