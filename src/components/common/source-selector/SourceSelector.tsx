import {Link, Outlet} from "react-router";


export const SourceSelector = () => {
    return (
        <div className="mt-6">
            {/* Навігація джерел */}
            <ul className="flex space-x-6 border-b border-gray-300 pb-2 mb-4">
                <li>
                    <Link
                        to="jsonplaceholder"
                        className="px-3 py-1 rounded-t-md hover:bg-gray-200 transition font-medium text-gray-700"
                    >
                        ❗ JSONplaceholder ❗
                    </Link>
                </li>
                <li>
                    <Link
                        to="dummyjson"
                        className="px-3 py-1 rounded-t-md hover:bg-gray-200 transition font-medium text-gray-700"
                    >
                        ❗ DUMMYjson ❗
                    </Link>
                </li>
            </ul>

            {/* Контент */}
            <Outlet />
        </div>
    );
};
