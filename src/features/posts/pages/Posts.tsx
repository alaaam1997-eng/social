import { getAllPosts } from "@/api/posts.api"
import type { Post } from "@/types/post.type"
import { useEffect, useState } from "react"
import PostCard from "../components/PostCard"
import PostCardSkeleton from "../components/PostCarSkeleton"
export default function Posts() {
    const [allPosts, setAllPosts] = useState<null | Post[]>(null)
    const [loading, setLoading] = useState<boolean>(false)
    useEffect(() => {
        async function handleGetPosts() {
            setLoading(true)
            try {
                const result = await getAllPosts()
                if (result.success) {
                    setAllPosts(result.data.posts)
                }
            } catch (err) {
                console.dir(err)
            } finally { setLoading(false) }
        }
        handleGetPosts()
    }, [])
    
    return <>
        <div className="container">
            {loading && Array.from({length:20}).map((_,index)=><PostCardSkeleton key={index}/>) }
            {allPosts && allPosts.map((post: Post) => <PostCard key={post._id} post={post} />)}

        </div>
    </>
}