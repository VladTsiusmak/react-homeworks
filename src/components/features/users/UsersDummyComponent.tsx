import {useEffect, useState} from "react";
import type {IUserDummy} from "../../../models/models-dummyjson/IUserDummy.ts";
import {getService} from "../../../services/api/api.service.ts";
import {UserDummyComponent} from "./UserDummyComponent.tsx";

export const UsersDummyComponent = () => {
    const[users, setUsers] = useState<IUserDummy[]>([]);

    useEffect(() => {
        getService.getUsersOfDummyJson()
            .then(allUsersOfDummy => setUsers(allUsersOfDummy));
    }, [])
    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">Users Dummy:</h2>
            {users.map((user) => {
                return (
                    <UserDummyComponent key={user.id} user={user}/>
                )
            })}
        </div>
    );
};
