import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

export default function AuthGuard({children}:{children:ReactNode}) {
  const isLoggedIn = localStorage.getItem('token');
  if(isLoggedIn){
    return <Navigate to={'/'}/>
  }
  return children
}
