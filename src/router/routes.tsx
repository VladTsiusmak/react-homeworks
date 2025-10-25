
import {Layout} from "../components/common/layout/Layout.tsx";
import {SourceSelector} from "../components/common/source-selector/SourceSelector.tsx";
import {UsersPlaceholderPage} from "../pages/users-pages/UsersPlaceholderPage.tsx";
import {UsersDummyPage} from "../pages/users-pages/UsersDummyPage.tsx";

import {createBrowserRouter} from "react-router";
import {PostsPlaceholderPage} from "../pages/posts-pages/PostsPlaceholderPage.tsx";
import {PostsDummyPage} from "../pages/posts-pages/PostsDummyPage.tsx";
import {CommentsPlaceholderPage} from "../pages/comments-pages/CommentsPlaceholderPage.tsx";
import {CommentsDummyPage} from "../pages/comments-pages/CommentsDummyPage.tsx";

export const routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        children: [
            {
                path: 'users',
                element: <SourceSelector/>,
                children: [
                    { path: 'jsonplaceholder', element: <UsersPlaceholderPage/> },
                    { path: 'dummyjson', element: <UsersDummyPage/> },
                ]
            },
            {
                path: 'posts',
                element: <SourceSelector/>,
                children: [
                    { path: 'jsonplaceholder', element: <PostsPlaceholderPage/> },
                    { path: 'dummyjson', element: <PostsDummyPage/> },
                ]
            },
            {
                path: 'comments',
                element: <SourceSelector/>,
                children: [
                    { path: 'jsonplaceholder', element: <CommentsPlaceholderPage/> },
                    { path: 'dummyjson', element: <CommentsDummyPage/> },
                ]
            }
        ]
    }
]);
