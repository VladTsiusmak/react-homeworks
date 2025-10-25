import type {IPostDummy} from "./IPostDummy.ts";

export interface IPostsPesponseDummy {
    posts: IPostDummy[];
    total: number;
    skip: number;
    limit: number;
}
