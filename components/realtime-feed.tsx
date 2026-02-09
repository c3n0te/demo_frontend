"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createClient } from '@/lib/supabase/client'
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { ThumbsUp,  MessageSquareText, RotateCcw, Send, Ellipsis } from "lucide-react"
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

interface PostData {
  post: string,
}

export default function RealtimeFeed({ posts } : { posts: PostData[] }) {
  const router = useRouter()
  const supabase = createClient()
  
  useEffect(() => {
    supabase.realtime.setAuth()
    const channel = supabase.channel("notifications").on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "posts",
    }, (payload) => {
      console.log("realtime feed notification: ", payload)
      router.refresh()
    }).subscribe()
    
    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, router])
  
  return (
    <div>
      { posts.map((item, index) => (
        <div key={index} className="pt-6 mx-10 justify-center">
          <Card>
            <div className="flex justify-between">
              <div className="relative top-0 right-0 grid-cols-1">
                <Avatar className="mx-4">
                  <AvatarImage src="https://github.com/evilrabbit.png" />
                  <AvatarFallback>ER</AvatarFallback>
                </Avatar>
              </div>
              <div className="justify-end">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="">
                      <Ellipsis />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuGroup>
                      <DropdownMenuItem>Save</DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            <CardContent className="flex mx-4 break-all">{item.post}</CardContent>
            <CardDescription className="mx-10">{4} likes</CardDescription>
            <CardFooter>  
              <Button variant="ghost">
                <ThumbsUp />Like
              </Button>
              <Button variant="ghost">
                <MessageSquareText />Comment
              </Button>
              <Button variant="ghost">
                <RotateCcw />Repost
              </Button>
              <Button variant="ghost">
                <Send />Send
              </Button>
            </CardFooter>
          </Card>

        </div>
      ))}
    </div>  
  );
}
