import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ChartAreaInteractive } from '@/components/area-chart'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


interface VisitorData {
  date: string,
  mobile: number,
  desktop: number,
}

export default async function ProtectedPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getClaims()
  if (error || !data?.claims) {
    redirect('/auth/login')
  }

  const chartData = await supabase.from("visitor_data").select("*")
  const visitorData: VisitorData[] = JSON.parse(JSON.stringify(chartData.data))

  return (
    <>
    <ChartAreaInteractive visitorData={visitorData}/>
    <br />
    <div className="grid place-items-center grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
    </Card>
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
    </Card>
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
    </Card>
    </div>
    </>
  )
}
