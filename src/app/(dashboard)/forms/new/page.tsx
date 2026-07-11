import { FormBuilder } from "@/components/forms/form-builder"
import { ChevronLeft, Save } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NewFormPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="shrink-0">
            <Link href="/forms">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Create Form</h1>
            <p className="text-muted-foreground">
              Build a custom form to collect information from clients.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline">Preview</Button>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Form
          </Button>
        </div>
      </div>

      <FormBuilder />
    </div>
  )
}
