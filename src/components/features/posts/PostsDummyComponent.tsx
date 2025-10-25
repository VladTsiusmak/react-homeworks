import type {IPostDummy} from "../../../models/models-dummyjson/IPostDummy.ts";
import {useEffect, useState} from "react";
import {getService} from "../../../services/api/api.service.ts";
import {PostDummyComponent} from "./PostDummyComponent.tsx";


export const PostsDummyComponent = () => {
    const [posts, setPosts] = useState<IPostDummy[]>([]);

    useEffect(() => {
        getService.getPostsOfDummyJson()
            .then(allPostsOfDummy => setPosts(allPostsOfDummy));
    }, []);
    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">Posts Dummy:</h2>
            {posts.map((post) => {
                return (
                    <PostDummyComponent key={post.id} post={post}/>
                )
            })}
        </div>
    );
};
