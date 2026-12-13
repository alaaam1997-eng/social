import { createContext, useState, type ReactNode } from "react"

interface AuthContextValue{
    token:string|null,
    setToken:(t:string|null)=>void
}
export const AuthContext = createContext<AuthContextValue>({token:null,setToken:()=>{}})
export default function AuthContextProvider({children}:{children:ReactNode}) {
    const [token,setToken] = useState<string|null>(function(){return localStorage.getItem('token')})
  return <AuthContext.Provider value={{token,setToken}}>
    {children}
  </AuthContext.Provider>


}
