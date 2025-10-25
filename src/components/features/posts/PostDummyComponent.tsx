import type {IPostDummy} from "../../../models/models-dummyjson/IPostDummy.ts";
import type {FC} from "react";


type PostDummyProps = {
    post: IPostDummy;
}

export const PostDummyComponent:FC<PostDummyProps> = ({post}) => {
    return (
        <div>
            <h3>✅{post.id}. {post.title}</h3>
            <p>{post.body}</p>
        </div>
    );
};
