import Button from "../../common/Button/Button";

import { AuthorItemProps } from "./AuthorItem.types";

import styles from "./AuthorItem.module.css";

const AuthorItem: React.FC<AuthorItemProps> = ({
    id,
    authorName,
    name,
    buttonText,
    onButtonClick,
}) => {
    const displayName = authorName ?? name ?? "";
    return (
        <div className={styles["author-item"]}>
            <span className={styles["author-item__name"]}>{displayName}</span>
            <Button
                onClick={() => onButtonClick?.(id)}
                className={styles["author-item__button"]}
            >
                {buttonText}
            </Button>
        </div>
    );
};

export default AuthorItem;
