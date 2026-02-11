"use client"

import {
  Card,
  CardFooter,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { createClient } from '@/lib/supabase/client'
import Form from "next/form"
 

export default function CreatePost() {
  async function addPost(formData: FormData) {
    const supabase = createClient()
    const currUser = await supabase.auth.getUser()
    const userId = currUser.data?.user?.id
    
    const postData = { 
      post: formData.get("post"),
      user_id: userId,
    }
    
    const { error } = await supabase
      .from("posts")
      .insert(postData)
    
    if (error !== null) {
      console.error("Failed to insert post: ", error)
    }
    return;
  } 
  
  return (
    <Card className="@container/card mx-10">
      <Form action={addPost}>
        <div className="flex justify-left sm:max-w-full lg:max-w-full px-2">
          <div className="ps-2 gap-2">
            <Avatar>
              <AvatarImage src="https://github.com/evilrabbit.png" />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex-1 ps-4 pe-18 min-w-full max-w-full">
            <Field>
              <Label htmlFor="post"/> 
              <Textarea className="px-2 resize-none break-all" placeholder="Start a post" id="post" name="post"/>
            </Field>
          </div>
        </div>
        <div className="flex pt-4 justify-end">
          <CardFooter>
            <Button type="submit">Post</Button>
          </CardFooter>
        </div>
      </Form>
    </Card>
  );
}
