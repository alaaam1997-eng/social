import { isAxiosError } from "axios";
import { api } from "./axios";
import type { GetAllPostsResponse } from "@/types/post.type";

export async function getAllPosts(page:number) {
    
    try {
        const { data } = await api.get<GetAllPostsResponse>('/posts', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            },
            params: {
                limit: 20,
                sort:'-createdAt',
                page:page
            }
        })
        console.log(data);
        return data
    } catch (err) {
        console.dir(err);
        if (isAxiosError(err)) {
            throw Error(err.response?.data.message || err.message, { cause: err })
        }
        throw Error('something went wrong try again later', { cause: err })


    }
}
