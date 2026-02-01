import { redirect } from 'next/navigation'
import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { ChartAreaInteractive } from '@/components/area-chart'
import { IconTrendingUp } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface VisitorData {
  date: string,
  mobile: number,
  desktop: number,
}

interface TableData {
  Invoice: string,
  Status: string,
  Method: string,
  Amount: string,
}

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getClaims()
  if (error || !data?.claims) {
    redirect('/auth/login')
  }

  const chartDataRes = await supabase.from("visitor_data").select("*")
  const tableDataRes = await supabase.from("table_data").select("*")
  const visitorData: VisitorData[] = JSON.parse(JSON.stringify(chartDataRes.data))
  const tableData: TableData[] = JSON.parse(JSON.stringify(tableDataRes.data))

  const totalVisitorsRes = await fetch("https://demobackend-production-45be.up.railway.app/total_visitors")
  const avgMonthlyRes = await fetch("https://demobackend-production-45be.up.railway.app/average_monthly_visitors")
  const peakDayRes = await fetch("https://demobackend-production-45be.up.railway.app/peak_day")
  const totalVisitors = await totalVisitorsRes.json()
  const avgMonthly = await avgMonthlyRes.json()
  const peakDay = await peakDayRes.json()

  
  return (
    <>
    <div className="mx-auto px-10">
      <Suspense>
        <ChartAreaInteractive visitorData={visitorData}/>
      </ Suspense>
    </div>
    <br />
    <div className="grid px-10 mx-auto grid-cols-1 sm:grid-cols-3 lg:grid-cols-3">
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 pe-2 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Total Annual Visitors</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            { totalVisitors.total_visitors }
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <IconTrendingUp />
                +12.5%
              </Badge>
            </CardAction>
          </CardHeader>
        </Card>
      </div>
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Average Monthly Visitors</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            { avgMonthly.average_monthly_visitors }
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 ps-2 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Peak Day</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            { peakDay.peak_day }
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
    <div className="mx-auto pt-6 px-10">
      <Card className="@container/card">
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tableData.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{row.Invoice}</TableCell>
                <TableCell>{row.Status}</TableCell>
                <TableCell>{row.Method}</TableCell>
                <TableCell className="text-right">{row.Amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table> 
      </Card>
    </div>
    </>
  )
}
