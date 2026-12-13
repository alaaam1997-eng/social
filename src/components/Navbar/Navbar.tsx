import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";

export default function Navbar() {
    const { token: isLoggedIn, setToken } = useContext(AuthContext)
    const navigat = useNavigate()
    function logOut(){
        localStorage.removeItem('token')
        setToken(null)
        navigat('/login')
    }
    return <>
        <nav>
            <ul className="flex justify-between bg-blue-400 text-slate-50 p-5">
                {isLoggedIn && <><li><Link to={'/'}>Posts</Link></li>
                    <li><Link to={'/profile'}>Profile</Link></li></>}
                {!isLoggedIn && <>
                    <li><Link to={'/login'}>Login</Link></li>
                    <li><Link to={'/register'}>Register</Link></li>
                </>}
                {isLoggedIn && <li><Button onClick={logOut}>SignOut</Button></li>}

            </ul>
        </nav>
    </>
}