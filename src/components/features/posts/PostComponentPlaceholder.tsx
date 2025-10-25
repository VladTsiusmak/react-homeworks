
import type {IPostJsonplaceholder} from "../../../models/models-jsonplaceholder/IPostJsonplaceholder.ts";
import type {FC} from "react";

type PostPlaceholderProps = {
    post: IPostJsonplaceholder
}

export const PostComponentPlaceholder:FC<PostPlaceholderProps> =  ({post}) => {
    return (
        <div>
            <h3>✅{post.id}. {post.title}</h3>
            <p>{post.body}</p>
        </div>
    );
};
