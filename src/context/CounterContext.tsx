import { createContext, useState, type ReactNode } from "react";
interface CounterContextValueType {
    counter:Number,
    setCounter:(n:number)=>void
}
export const CounterConext = createContext<CounterContextValueType>({counter:0 , setCounter:(()=>{})})
export default function CounterContextProvider({children}:{children:ReactNode}){
    const [counter,setCounter] = useState<number>(0)
    return<CounterConext.Provider value={{counter,setCounter}} >
        {children}
    </CounterConext.Provider>

} 