import type {FC} from "react";
import type {IUserJsonplaceholder} from "../../../models/models-jsonplaceholder/IUserJsonplaceholder.ts";

type UserPlaceholderProps = {
    user:IUserJsonplaceholder
}
export const UserPlaceholderComponent: FC<UserPlaceholderProps> = ({user}) => {
    return (
        <div>
            ✅{user.name}
        </div>
    );
};
