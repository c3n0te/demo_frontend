"use client"
import { Dropzone, DropzoneContent, DropzoneEmptyState } from "@/components/dropzone";
import { useSupabaseUpload } from '@/hooks/use-supabase-upload'

export default function UploadPage() {
  const props = useSupabaseUpload({
    bucketName: process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET!,
    path: 'test',
    allowedMimeTypes: ['image/jpeg', "image/png", "text/csv"],
    maxFiles: 1,
    maxFileSize: 1000 * 1000 * 50, // 50MB,
  })

  return (
    <div className="flex mx-auto pt-6 justify-center">
      <Dropzone {...props}> 
        <DropzoneEmptyState />
        <DropzoneContent />
      </Dropzone>
    </ div>
  );
}
