import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
    const estaAutorizado = false;

    if (!estaAutorizado) {
        return <Navigate to="/login" />;
    }
    return children;
}

export default PrivateRoute;