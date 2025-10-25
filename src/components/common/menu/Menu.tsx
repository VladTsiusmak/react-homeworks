import {Link} from "react-router";


export const Menu = () => {
    return (
        <nav className="w-full bg-gray-800 text-white shadow-md">
            <ul className="flex space-x-6 px-6 py-3">
                <li>
                    <Link
                        to="/users"
                        className="hover:text-yellow-400 transition"
                    >
                        ✔ USERS
                    </Link>
                </li>
                <li>
                    <Link
                        to="/posts"
                        className="hover:text-yellow-400 transition"
                    >
                        ✔ POSTS
                    </Link>
                </li>
                <li>
                    <Link
                        to="/comments"
                        className="hover:text-yellow-400 transition"
                    >
                        ✔ COMMENTS
                    </Link>
                </li>
            </ul>
        </nav>
    );
};
