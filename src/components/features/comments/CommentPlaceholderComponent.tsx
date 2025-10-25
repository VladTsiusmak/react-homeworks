import type {FC} from "react";
import type {ICommentJsonplaceholder} from "../../../models/models-jsonplaceholder/ICommentJsonplaceholder.ts";


type CommentPlaceholderProps = {
    comment: ICommentJsonplaceholder
}

export const CommentPlaceholderComponent: FC<CommentPlaceholderProps> = ({comment}) => {
    return (
        <div>
            <h3>✅{comment.id}. {comment.name}</h3>
            <p>{comment.body}</p>
            <p>{comment.email}</p>
        </div>
    );
};
