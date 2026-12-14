import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Heart, MessageCircle, Share } from "lucide-react";

export default function PostCard() {
    return <>
        <Card className="p-0 my-4">
            <CardHeader className="bg-blue-400 p-5 text-slate-50">
                <div className="flex justify-between">
                <div className="flex gap-3">
                <img src="" className="size-[30px]" alt="" />
                <div>
                    <p>Name</p>
                    <p>Date</p>
                </div>
                </div>
                <div><Button>Delete</Button></div>

                </div>
            </CardHeader>
            <CardContent>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maxime qui molestias veniam sequi autem, dignissimos quis molestiae nostrum ipsum accusantium praesentium sit a itaque voluptates ipsam eum non perspiciatis rem!</p>
                <img src="" className="h-[300px]" alt="" />
            </CardContent>
            <CardFooter className="bg-blue-400 p-5">
                <div className="flex w-full justify-between text-slate-50">
                    <div><span>3</span><Heart/></div>
                    <div><span>5</span><MessageCircle/></div>
                    <div><span>1</span><Share/></div>
                </div>
            </CardFooter>
        </Card>
    </>
}
