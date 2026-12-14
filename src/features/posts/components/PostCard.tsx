import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Post } from "@/types/post.type";
import { Heart, MessageCircle, Share } from "lucide-react";

export default function PostCard({post}:{post:Post}) {
    const {commentsCount,likesCount,body,image,createdAt,user:{name,photo,username}} = post
    return <>
        <Card className="p-0 my-4">
            <CardHeader className="bg-blue-400 p-5 text-slate-50">
                <div className="flex justify-between">
                <div className="flex gap-3">
                <img src={photo} className="size-[30px] rounded-full" alt="" />
                <div>
                    <p>{name}@{username}</p>
                    <p>{createdAt}</p>
                </div>
                </div>
                <div><Button>Delete</Button></div>

                </div>
            </CardHeader>
            <CardContent>
                {body&&<p>{body}</p>}
                {image&&<img src={image} className="h-[300px] object-contain" alt="" />}
            </CardContent>
            <CardFooter className="bg-blue-400 p-4">
                <div className="flex w-full justify-between text-slate-50">
                    <div><span>{likesCount}</span><Heart/></div>
                    <div><span>{commentsCount}</span><MessageCircle/></div>
                    <div><Share/></div>
                </div>
            </CardFooter>
        </Card>
    </>
}
