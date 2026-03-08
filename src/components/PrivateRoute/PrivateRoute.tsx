import { Navigate } from "react-router-dom";

import type { PrivateRouteProps } from "./PrivateRoute.types";

const PrivateRoute: React.FC<PrivateRouteProps> = ({
    isAllowed,
    redirectPath = "/login",
    children,
}) => {
    if (!isAllowed) {
        return <Navigate to={redirectPath} replace />;
    }

    return <>{children}</>;
};

export default PrivateRoute;
