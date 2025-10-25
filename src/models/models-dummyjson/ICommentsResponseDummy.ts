import type {ICommentDummy} from "./ICommentDummy.ts";

export interface ICommentsResponseDummy {
    comments: ICommentDummy[];
    total: number;
    skip: number;
    limit: number;
}
