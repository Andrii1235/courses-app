export interface AuthorItemProps {
    id: string;
    authorName?: string;
    name?: string;
    buttonText: string;
    onButtonClick?: (id: string) => void;
}
