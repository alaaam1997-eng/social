import LoginPage from "./features/auth/pages/Login"
import { createBrowserRouter } from "react-router-dom"
import RegisterPage from "./features/auth/pages/Register"
import Posts from "./features/posts/pages/Posts"
import Profile from "./features/profile/pages/Profile"
import MainLayuot from "./layout/MainLayuot"
import AuthGuard from "./Guards/AuthGuad/AuthGuard"
import Guard from "./Guards/Guard"

const routs = createBrowserRouter([
    { path: '/', element: <MainLayuot />,children:[
        { path: '/', element:<Guard><Posts /></Guard>  },
        { path: '/profile', element: <Guard><Profile /></Guard> },
        { path: '/login', element:<AuthGuard><LoginPage /></AuthGuard>  },
        { path: '/register', element: <AuthGuard><RegisterPage /></AuthGuard> },
        { path: '*', element: <h1>404</h1> }
    ] },
])
export default routs