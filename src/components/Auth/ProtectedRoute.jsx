import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

// Wraps a page that needs a logged-in user. Otherwise sends the visitor
// to /login and remembers where they wanted to go.
function ProtectedRoute({ children }) {
    const { isLoggedIn } = useAuth();
    const location = useLocation();

    if (!isLoggedIn) {
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }

    return children;
}

export default ProtectedRoute;
