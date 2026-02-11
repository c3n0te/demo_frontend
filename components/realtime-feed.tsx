"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ThumbsUp,  MessageSquareText, RotateCcw, Ellipsis } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Card,
  CardFooter,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Toggle } from "@/components/ui/toggle"


interface PostData {
  id: string,
  post: string,
  user_id: string,
}

interface LikeData {
  user_id: string,
  post_id: string,
}

interface CommentData {
  user_id: string,
  post_id: string,
  comment: string, 
}

export default function RealtimeFeed({ posts, likes, comments } 
  : { posts: PostData[], likes: LikeData[], comments: CommentData[] }) {
  const router = useRouter()
  const supabase = createClient()
  
  useEffect(() => {
    supabase.realtime.setAuth()
    const channel = supabase.channel("notifications").on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "posts",
    }, (payload) => {
      console.log("realtime feed notification (posts): ", payload)
      router.refresh()
    }).subscribe()
    
    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, router])
  
 
  async function toggleLikePost(postId: string) {
    const currUser = await supabase.auth.getUser()
    const userId = currUser.data?.user?.id
    const currLikeRes = await supabase.from("likes")
      .select("*")
      .eq("post_id", postId)
      .eq("user_id", userId)
    
    const currLike = await JSON.parse(JSON.stringify(currLikeRes))
    if (currLike.data.length === 1) {
      const likeId = currLike.data[0].id
      const { error } = await supabase.from("likes")
        .delete()
        .eq("id", likeId)
      
      if (error !== null) {
        console.error(error)
      }
      
      return
    }
    
    const likeData = { 
      post_id: postId,
      user_id: userId,
    }

    const { error } = await supabase
      .from("likes")
      .upsert(likeData, {ignoreDuplicates: true})

    if (error !== null) {
      console.error(error)
    }
  }

  async function repost(post: string) {
    const currUser = await supabase.auth.getUser()
    const userId = currUser.data?.user?.id
    const { error } = await supabase
      .from("posts")
      .insert({ post: post, user_id: userId })

    if (error !== null) {
      console.error(error)
    }
  }
  
  return (
    <div>
      { posts.map((item, index) => (
        <div key={index} className="pt-6 mx-10 justify-center">
          <Card>
            <div className="flex justify-between">
              <Avatar className="mx-4">
                <AvatarImage src="https://github.com/evilrabbit.png" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="">
                    <Ellipsis />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    <DropdownMenuItem>Save</DropdownMenuItem>
                    <DropdownMenuItem>Remove</DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <CardContent className="flex mx-4 break-all">{item.post}</CardContent>
            <CardDescription className="mx-10">{item.id} likes</CardDescription>
            <CardFooter className="min-w-full max-w-full">  
              <Toggle onClick={() => toggleLikePost(item.id)}>
                <ThumbsUp />Like
              </Toggle>
              <Button variant="ghost">
                <MessageSquareText />Comment
              </ Button>
              <Button variant="ghost" onClick={() => repost(item.post)}>
                <RotateCcw />Repost
              </Button>
            </CardFooter>
          </Card>
        </div>
      ))}
    </div>  
  );
}
