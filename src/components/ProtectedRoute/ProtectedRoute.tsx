import { Navigate } from "react-router-dom";

import type { ProtectedRouteProps } from "./ProtectedRoute.types";

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
    isAllowed,
    redirectPath = "/login",
    children,
}) => {
    if (!isAllowed) {
        return <Navigate to={redirectPath} replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
