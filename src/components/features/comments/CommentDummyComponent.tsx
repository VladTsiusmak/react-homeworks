import type {ICommentDummy} from "../../../models/models-dummyjson/ICommentDummy.ts";
import type {FC} from "react";


type CommentDummyProps = {
    comment: ICommentDummy;
}

export const CommentDummyComponent:FC<CommentDummyProps> = ({comment}) => {
    return (
        <div>
            <h3>✅{comment.id}. {comment.user.username}</h3>
            <p>{comment.body}</p>
        </div>
    );
};
