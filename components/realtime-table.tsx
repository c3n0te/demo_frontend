"use client"

import AddTableRow from "@/components/add-table-row"
import SubTableRow from "@/components/sub-table-row"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useEffect } from "react"
import { createClient } from '@/lib/supabase/client'
import { useRouter } from "next/navigation"

interface TableData {
  Invoice: string,
  Status: string,
  Method: string,
  Amount: string,
  user_id: string,
}


export default function RealTimeTable({ tableData } : { tableData: TableData[] }) {
  const supabase = createClient() 
  const router = useRouter()

  useEffect(() => {
    supabase.realtime.setAuth()
    const channel = supabase.channel("notifications").on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "table_data",
    }, (payload) => {
      console.log("realtime table notification")
      console.log(payload)
      router.refresh()
    }).subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, router])

  return (
    <div className="mx-auto pt-6 px-10">
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Invoice Table</CardTitle>
      </CardHeader>
      <Table>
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
    <CardFooter className="gap-2">
      <AddTableRow />
      <SubTableRow />
    </ CardFooter>
    </Card>
  </div>
  );
}
