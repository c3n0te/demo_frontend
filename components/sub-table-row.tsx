import { Button } from "@/components/ui/button"
import Form from "next/form"
import { Minus } from "lucide-react"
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
import { createClient } from '@/lib/supabase/server'

export default async function SubTableRow() {
  async function addRow(formData: FormData) {
    "use server"
    const supabase = await createClient()
    const inv = formData.get("invoice")
    
    const { error } = await supabase
      .from("table_data")
      .delete()
      .eq("Invoice", inv)
    
    if (error) {  
      console.error(error)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Minus />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <Form action={addRow}>
          <DialogHeader>
            <DialogTitle>Subtract row</DialogTitle>
            <DialogDescription className="pb-6">
              Subtract a row to the existing table and sync with the database
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="invoice">Invoice</Label>
              <Input id="invoice-1" name="invoice" defaultValue="" />
            </Field>
          </FieldGroup>
          <DialogFooter className="pt-6">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Subtract row</Button>
          </DialogFooter>
        </Form>
      </DialogContent>
  </Dialog>
  );
}

