import type {ICommentUserDummy} from "./ICommentUserDummy.ts";

export interface ICommentDummy {
    id: number;
    body: string;
    postId: number;
    likes: number;
    user: ICommentUserDummy;
}
