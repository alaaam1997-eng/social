import { getAllPosts } from "@/api/posts.api"
import type { Post } from "@/types/post.type"
import { useEffect, useState } from "react"
import PostCard from "../components/PostCard"
import PostCardSkeleton from "../components/PostCarSkeleton"
import { useInfiniteQuery } from "@tanstack/react-query"
import { useInView } from "react-intersection-observer";

export default function Posts() {
  const {data , fetchNextPage ,isPending,isFetchingNextPage} = useInfiniteQuery({
    queryKey:['allPosts'],
    initialPageParam:1,
    queryFn:({pageParam})=> getAllPosts(pageParam),
    getNextPageParam:(lastResponse)=>  {
      const {currentPage,nextPage,numberOfPages} = lastResponse.meta.pagination;
      if (currentPage>=numberOfPages){
        return undefined
      }
      return nextPage
    }
  })
  const {ref , inView} = useInView()

useEffect(()=>{
  if(inView){
    fetchNextPage()
  }
},[inView,fetchNextPage])






  return <>
  <div className="container">
    {data?.pages.flatMap((response)=>response.data.posts).map((post)=><PostCard key={post._id} post={post}/>)}   
    {isFetchingNextPage && <PostCardSkeleton/>}
    {isPending && <PostCardSkeleton/>} 
    <div ref={ref}></div>
  </div>
  </>
}