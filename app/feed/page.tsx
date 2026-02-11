import { createClient } from '@/lib/supabase/server'
import RealtimeFeed from "@/components/realtime-feed"
import CreatePost from "@/components/create-post"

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

export default async function FeedPage() {
  const supabase = await createClient()
  const postsRes = await supabase.from("posts").select("*")
  const likesRes = await supabase.from("likes").select("*")
  const commentsRes = await supabase.from("comments").select("*")
  const posts: PostData[] = JSON.parse(JSON.stringify(postsRes.data))
  const likes: LikeData[] = JSON.parse(JSON.stringify(likesRes.data)) 
  const comments: CommentData[] = JSON.parse(JSON.stringify(commentsRes.data)) 
  
  return (
    <div>
      <CreatePost />
      <RealtimeFeed posts={posts} likes={likes} comments={comments}/>
    </div>
  );
}
