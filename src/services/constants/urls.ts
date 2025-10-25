export const urls = {
    users: {
        allUsersOfJsonplaceholder: import.meta.env.VITE_BASE_URL_JSONPLACEHOLDER + '/users',
        allUsersOfDummyjson: import.meta.env.VITE_BASE_URL_DUMMYJSON + '/users',
    },
    posts: {
        allPostsOfJsonplaceholder: import.meta.env.VITE_BASE_URL_JSONPLACEHOLDER + '/posts',
        allPostsOfDummyjson: import.meta.env.VITE_BASE_URL_DUMMYJSON + '/posts',
    },
    comments: {
        allCommentsOfJsonplaceholder: import.meta.env.VITE_BASE_URL_JSONPLACEHOLDER + '/comments',
        allCommentsOfDummyjson: import.meta.env.VITE_BASE_URL_DUMMYJSON + '/comments',
    }
}
