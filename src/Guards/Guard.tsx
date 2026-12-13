import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

export default function Guard({children}:{children:ReactNode}) {
  const isLoggedIn = localStorage.getItem('token');
  if(isLoggedIn){
    return children
  }
  return <Navigate to={'/login'}/>
}
