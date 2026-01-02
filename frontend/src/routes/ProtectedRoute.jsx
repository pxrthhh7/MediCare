import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoute = ({ children, allowedRoles }) => {
    const userToken = Cookies.get("token");        // patient / admin
    const doctorToken = Cookies.get("doctorToken"); // doctor

    const role = localStorage.getItem("role"); // "user" | "admin"

    // 🚫 NOT LOGGED IN
    if (!userToken && !doctorToken) {
        return <Navigate to="/login" replace />;
    }

    // 👨‍⚕️ DOCTOR LOGGED IN
    if (doctorToken) {
        if (!allowedRoles.includes("doctor")) {
            return <Navigate to="/doctor-dashboard" replace />;
        }
        return children;
    }

    // 👤 USER / 👑 ADMIN LOGGED IN
    if (userToken) {
        if (!allowedRoles.includes(role)) {
            return <Navigate to="/" replace />;
        }
        return children;
    }

    return <Navigate to="/login" replace />;
};

export default ProtectedRoute;
