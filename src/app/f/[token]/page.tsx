import { FormRenderer } from "@/components/forms/form-renderer"
import { Building2 } from "lucide-react"

export default function PublicFormPage({ params }: { params: { token: string } }) {
  // In a real app, we'd fetch the form data by token here.
  // For this mock, we just display the renderer.
  const formTitle = "Website Intake Form"
  const formDescription = "Please provide some details about your project so we can prepare for our kickoff meeting."

  return (
    <div className="min-h-screen bg-muted/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            Byteforge ClientHub
          </h1>
        </div>

        <div className="bg-background rounded-lg border shadow-sm overflow-hidden">
          <div className="bg-primary/5 p-8 border-b">
            <h2 className="text-2xl font-semibold">{formTitle}</h2>
            <p className="mt-2 text-muted-foreground">{formDescription}</p>
          </div>
          <div className="p-8">
            <FormRenderer />
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Powered by Byteforge ClientHub
        </p>
      </div>
    </div>
  )
}
