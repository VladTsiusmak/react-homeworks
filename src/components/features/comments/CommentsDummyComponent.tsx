import {useEffect, useState} from "react";
import type {ICommentDummy} from "../../../models/models-dummyjson/ICommentDummy.ts";
import {getService} from "../../../services/api/api.service.ts";
import {CommentDummyComponent} from "./CommentDummyComponent.tsx";


export const CommentsDummyComponent = () => {
    const [comments, setComments] = useState<ICommentDummy[]>([])

    useEffect(() => {
        getService.getCommentsOfDummyJson()
            .then(allComments => setComments(allComments))
    }, []);


    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">Comments Dummy:</h2>
            {comments.map((comment: ICommentDummy) =>
            {
                return (
                    <CommentDummyComponent key={comment.id} comment={comment} />
                )
            })}
        </div>
    );
};
