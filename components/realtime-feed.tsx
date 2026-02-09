"use client"

import { createClient } from '@/lib/supabase/client'
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Card,
  CardFooter,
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
      console.log("realtime feed notification")
      console.log(payload)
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
            <CardHeader>{item.post}</CardHeader>
          </Card>
        </div>
        )
      )}
    </div>  
  );
}
