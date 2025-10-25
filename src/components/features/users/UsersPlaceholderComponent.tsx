import {useEffect, useState} from "react";
import type {IUserJsonplaceholder} from "../../../models/models-jsonplaceholder/IUserJsonplaceholder.ts";
import {getService} from "../../../services/api/api.service.ts";
import {UserPlaceholderComponent} from "./UserPlaceholderComponent.tsx";


export const UsersPlaceholderComponent = () => {
    const [users, setUsers] = useState<IUserJsonplaceholder[]>([]);

    useEffect(() => {
        getService.getUsersOfJsonPlaceholder()
            .then(allUsersJsonplaceholder => setUsers(allUsersJsonplaceholder));
    }, []);
    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">Users Placeholder:</h2>
            {users.map((user) => {
                return (
                    <UserPlaceholderComponent key={user.id} user={user}/>
                )
            })}
        </div>
    );
};
