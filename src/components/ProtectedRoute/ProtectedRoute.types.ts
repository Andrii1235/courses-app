import type { ReactNode } from "react";

export interface ProtectedRouteProps {
    isAllowed: boolean;
    redirectPath?: string;
    children: ReactNode;
}
