import {createBrowserRouter} from "react-router";
import {Layout} from "../layouts/Layout.tsx";
import {UsersPage} from "../pages/users-pages/UsersPage.tsx";
import {UsersJsonPlaceholderPage} from "../pages/users-pages/UsersJsonPlaceholderPage.tsx";
import {UsersDummyJsonPage} from "../pages/users-pages/UsersDummyJsonPage.tsx";
import {PostsPage} from "../pages/posts-pages/PostsPage.tsx";
import {PostsJsonPlaceholderPage} from "../pages/posts-pages/PostsJsonPlaceholderPage.tsx";
import {PostsDummyJsonPage} from "../pages/posts-pages/PostsDummyJsonPage.tsx";
import {CommentsJsonPlaceholderPage} from "../pages/comments-pages/CommentsJsonPlaceholderPage.tsx";
import {CommentsDummyJsonPage} from "../pages/comments-pages/CommentsDummyJsonPage.tsx";
import {CommentsPage} from "../pages/comments-pages/CommentsPage.tsx";

export const routes = createBrowserRouter([
    {path: '/', element: <Layout/>, children:[
            {path:'users',element:<UsersPage/>, children:[
                    {path:'jsonplaceholder', element:<UsersJsonPlaceholderPage/>},
                    {path:'dummyjson', element:<UsersDummyJsonPage/>},
                ]},
            {path:'posts', element:<PostsPage/>, children:[
                    {path:'jsonplaceholder', element: <PostsJsonPlaceholderPage/>},
                    {path:'dummyjson', element: <PostsDummyJsonPage/>},
                ]},
            {path:'comments', element:<CommentsPage/>,children:[
                    {path:'jsonplaceholder', element: <CommentsJsonPlaceholderPage/>},
                    {path: 'dummyjson', element: <CommentsDummyJsonPage/>},
                ]},
        ]}
])
