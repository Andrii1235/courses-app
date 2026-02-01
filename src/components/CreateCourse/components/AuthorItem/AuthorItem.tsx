import Button from "../../../../common/Button/Button";

import { AuthorItemProps } from "./AuthorItem.types";

import styles from "./AuthorItem.module.css";
import addIcon from "../../../../assets/authorItem_buttons/add_button_icon.svg";
import deleteIcon from "../../../../assets/authorItem_buttons/delete_button_icon.svg";

const AuthorItem: React.FC<AuthorItemProps> = ({
    authorName,
    actionType,
    onClick,
}) => {
    const buttonLabel = actionType === "add" ? "Add author" : "Delete author";
    const iconSrc = actionType === "add" ? addIcon : deleteIcon;

    return (
        <div className={styles["author-item"]}>
            <span className={styles["author-item__name"]}>{authorName}</span>
            <Button
                onClick={onClick}
                className={styles["author-item__button"]}
                aria-label={buttonLabel}
                title={buttonLabel}
            >
                <img
                    src={iconSrc}
                    alt=""
                    className={styles["author-item__icon"]}
                />
            </Button>
        </div>
    );
};

export default AuthorItem;
