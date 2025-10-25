import type {FC} from "react";
import type {IUserDummy} from "../../../models/models-dummyjson/IUserDummy.ts";

type UserDummyProps = {
    user: IUserDummy
}

export const UserDummyComponent:FC<UserDummyProps> = ({user}) => {
    return (
        <div>
            ✅{user.firstName} {user.lastName}
        </div>
    );
};
