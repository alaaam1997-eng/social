import type { registerValuesType } from "@/features/auth/schemas/RegesterSchema";
import { api } from "./axios";
import { isAxiosError } from "axios";
import type { AuthResponse } from "@/types/auth.type";
import type { loginValuesType } from "@/features/auth/schemas/LoginSchema";

export async function creatUser(values:registerValuesType){
    try{
        const {data} = await api.post<AuthResponse>('/users/signup',values);
        console.log(data);
        return data
    }catch(err){
        console.dir(err);
        if (isAxiosError(err)){
            throw Error(err.response?.data.message || err.message,{cause:err})
        }
        throw Error ('something went wrong try again later',{cause:err})
        

    }
    
}
export async function loginUser(values:loginValuesType){
    try{
        const {data} = await api.post<AuthResponse>('/users/signin',values);
        console.log(data);
        return data
    }catch(err){
        console.dir(err);
        if (isAxiosError(err)){
            throw Error(err.response?.data.message || err.message,{cause:err})
        }
        throw Error ('something went wrong try again later',{cause:err})
        

    }
    
}