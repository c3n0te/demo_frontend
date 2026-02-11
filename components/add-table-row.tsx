import { Button } from "@/components/ui/button"
import Form from "next/form"
import { Plus } from "lucide-react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from '@/lib/supabase/client'
import * as z from "zod"


const Tabledata = z.object({
  Invoice: z.string(),
  Status: z.string(),
  Method: z.string(),
  Amount: z.coerce.number(),
  user_id: z.string(),
})


export default function AddTableRow() {
  async function addRow(formData: FormData) {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const userId = user?.id
    const row = {
      Invoice: formData.get("invoice"),
      Status: formData.get("status"),
      Method: formData.get("method"),
      Amount: formData.get("amount"),
      user_id: userId, 
    }
  
    try {
      const tableData = Tabledata.parse(row)
      const { error } = await supabase
        .from("table_data")
        .insert(tableData) 
    
      if (error !== null) {  
        console.error(error)
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-black">
          <Plus />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <Form action={addRow}>
          <DialogHeader>
            <DialogTitle>Add row</DialogTitle>
            <DialogDescription className="pb-6">
              Add a row to the existing table and sync with the database
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="invoice">Invoice</Label>
              <Input id="invoice-1" name="invoice" defaultValue="" />
            </Field>
            <Field>
              <Label htmlFor="status">Status</Label>
              <Input id="status-1" name="status" defaultValue="" />
            </Field>
            <Field>
              <Label htmlFor="method">Method</Label>
              <Input id="method-1" name="method" defaultValue="" />
            </Field>
            <Field>
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount-1" name="amount" defaultValue="" />
            </Field>
          </FieldGroup>
          <DialogFooter className="pt-6">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Add row</Button>
          </DialogFooter>
        </Form>
      </DialogContent>
  </Dialog>
  );
}
