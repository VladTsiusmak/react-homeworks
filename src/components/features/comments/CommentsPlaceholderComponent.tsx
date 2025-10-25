import {useEffect, useState} from "react";
import type {ICommentJsonplaceholder} from "../../../models/models-jsonplaceholder/ICommentJsonplaceholder.ts";
import {getService} from "../../../services/api/api.service.ts";
import {CommentPlaceholderComponent} from "./CommentPlaceholderComponent.tsx";



export const CommentsPlaceholderComponent = () => {
    const [comments, setComments] = useState<ICommentJsonplaceholder[]>([]);

    useEffect(() => {
        getService.getCommentsOfJsonPlaceholder()
            .then(allComments => setComments(allComments));
    }, []);
    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">Comments Placeholder:</h2>
            {comments.map((comment: ICommentJsonplaceholder) => {
                return (
                    <CommentPlaceholderComponent key={comment.id} comment={comment} />
                )
            })}
        </div>
    );
};
