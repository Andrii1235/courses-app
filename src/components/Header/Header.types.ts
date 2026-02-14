export interface HeaderProps {
    isAuthorized: boolean;
    userName: string;
    onLogout: () => void;
}
