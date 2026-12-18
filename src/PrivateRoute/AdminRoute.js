import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from './../Hooks/useAuth';

// Only admin can enter this route
const AdminRoute = ({ children }) => {
    const { user, isAdmin, loading } = useAuth();
    const location = useLocation();
    if (loading) return 'loading';
    if (!user.email) return <Navigate to="/login" state={{ from: location }} replace />;
    return isAdmin ? children : (
        <div className="container p-3 p-md-5 text-center">
            <h2 className="section-title">Admin Only</h2>
            <p>You are not admin. Please login with admin account.</p>
        </div>
    );
};

export default AdminRoute;
