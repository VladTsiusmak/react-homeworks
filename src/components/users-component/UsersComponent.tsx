import {Link} from "react-router";

export const UsersComponent = () => {
    return (
        <ul>
            <li>
                <Link to={'jsonplaceholder'}>JSONplaceholder</Link>
            </li>
            <li>
                <Link to={'dummyjson'}>DUMMYjson</Link>
            </li>
        </ul>
    );
};
