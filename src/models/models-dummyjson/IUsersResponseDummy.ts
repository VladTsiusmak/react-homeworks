import type {IUserDummy} from "./IUserDummy.ts";

export interface IUsersResponseDummy {
    users: IUserDummy[];
    total: number;
    skip: number;
    limit: number;
}

