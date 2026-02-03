export interface AuthorItemProps {
    authorName: string;
    actionType: "add" | "delete";
    onClick?: () => void;
}
