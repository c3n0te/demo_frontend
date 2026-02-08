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
    supabase.channel("realtime posts").on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "posts",
    }, () => {
      console.log("hello world")
      router.refresh()
    }).subscribe()
  }, [supabase, router])
  
  return (
    <div>
      { posts.map((item, index) => (
        <div className="pt-6 mx-50 justify-center">
          <Card key={index}>
            <CardHeader>{item.post}</CardHeader>
          </Card>
        </div>
        )
      )}
    </div>  
  );
}
