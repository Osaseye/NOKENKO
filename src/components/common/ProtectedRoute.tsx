import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { PageLoader } from '@/components/common/PageLoader';

interface ProtectedRouteProps {
    allowedRoles?: string[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
    const { currentUser, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <PageLoader />;
    }

    if (!currentUser) {
        return <Navigate to='/auth/login' state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
        // Find best fallback route
        const fallback = currentUser.role === 'provider' ? '/doctor/dashboard' 
                       : currentUser.role === 'hospital_admin' ? '/admin/dashboard' 
                       : '/dashboard';
        return <Navigate to={fallback} replace />;
    }

    return <Outlet />;
};
