import type {IUserJsonplaceholder} from "../../models/models-jsonplaceholder/IUserJsonplaceholder.ts";
import type {IUserDummy} from "../../models/models-dummyjson/IUserDummy.ts";
import type {IUsersResponseDummy} from "../../models/models-dummyjson/IUsersResponseDummy.ts";
import type {IPostJsonplaceholder} from "../../models/models-jsonplaceholder/IPostJsonplaceholder.ts";
import type {IPostDummy} from "../../models/models-dummyjson/IPostDummy.ts";
import type {IPostsPesponseDummy} from "../../models/models-dummyjson/IPostsPesponseDummy.ts";
import type {ICommentJsonplaceholder} from "../../models/models-jsonplaceholder/ICommentJsonplaceholder.ts";
import type {ICommentDummy} from "../../models/models-dummyjson/ICommentDummy.ts";
import type {ICommentsResponseDummy} from "../../models/models-dummyjson/ICommentsResponseDummy.ts";
import {urls} from "../constants/urls.ts";

export const getService = {
    getUsersOfJsonPlaceholder: async (): Promise<IUserJsonplaceholder[]> => {
        return await fetch(urls.users.allUsersOfJsonplaceholder)
            .then(res => res.json())
    },
    getUsersOfDummyJson: async (): Promise<IUserDummy[]> => {
        const response: IUsersResponseDummy = await fetch(urls.users.allUsersOfDummyjson)
            .then((response) => response.json());
        return response.users
    },
    getPostsOfJsonPlaceholder: async (): Promise<IPostJsonplaceholder[]> => {
        return await fetch(urls.posts.allPostsOfJsonplaceholder)
            .then((response) => response.json())
    },
    getPostsOfDummyJson: async (): Promise<IPostDummy[]> => {
        const response: IPostsPesponseDummy = await fetch(urls.posts.allPostsOfDummyjson)
            .then((response) => response.json())
        return response.posts
    },
    getCommentsOfJsonPlaceholder: async (): Promise<ICommentJsonplaceholder[]> => {
        return await fetch(urls.comments.allCommentsOfJsonplaceholder)
            .then((response) => response.json())
    },
    getCommentsOfDummyJson: async (): Promise<ICommentDummy[]> => {
        const response: ICommentsResponseDummy = await fetch(urls.comments.allCommentsOfDummyjson)
            .then((response) => response.json())
        return response.comments
    },
}
