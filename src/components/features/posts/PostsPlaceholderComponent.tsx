import {useEffect, useState} from "react";
import type {IPostJsonplaceholder} from "../../../models/models-jsonplaceholder/IPostJsonplaceholder.ts";
import {getService} from "../../../services/api/api.service.ts";
import {PostComponentPlaceholder} from "./PostComponentPlaceholder.tsx";


export const PostsPlaceholderComponent = () => {
    const [posts, setPosts] = useState<IPostJsonplaceholder[]>([]);

    useEffect(() => {
        getService.getPostsOfJsonPlaceholder()
            .then(allPostsJsonplaceholder => setPosts(allPostsJsonplaceholder));
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">Posts Placeholder:</h2>
            {posts.map((post) => {
                return (
                    <div>
                        <PostComponentPlaceholder key={post.id} post={post}/>
                    </div>
                )
            })}
        </div>
    );
};
