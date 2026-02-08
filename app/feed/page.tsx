import { createClient } from '@/lib/supabase/server'
import RealtimeFeed from "@/components/realtime-feed"
import CreatePost from "@/components/create-post"

interface PostData {
  post: string,
}

export default async function FeedPage() {
  const supabase = await createClient()
  const postsRes = await supabase.from("posts").select("*")
  const posts: PostData[] = JSON.parse(JSON.stringify(postsRes.data))
  
  return (
    <div>
      <CreatePost />
      <RealtimeFeed posts={posts}/>
    </div>
  );
}
