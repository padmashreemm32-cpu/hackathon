import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (!isAdmin) {
        // If user is logged in but not admin, redirect to home
        return <Navigate to="/home" replace />;
    }

    return children;
};

export default AdminRoute;