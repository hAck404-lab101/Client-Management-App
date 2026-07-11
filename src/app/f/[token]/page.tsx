import { FormRenderer } from "@/components/forms/form-renderer"
import { FormSchema, FieldType } from "@/components/forms/form-types"
import { Building2 } from "lucide-react"

export default function PublicFormPage({ params }: { params: { token: string } }) {
  // In a real app, we'd fetch the form data by token here.
  // For this mock, we define a schema that matches the original hardcoded form.
  const mockSchema: FormSchema = {
    title: "Website Intake Form",
    description: "Please provide some details about your project so we can prepare for our kickoff meeting.",
    fields: [
      { id: "q1", type: "short_text" as FieldType, label: "1. Full Name", required: true, placeholder: "John Doe" },
      { id: "q2", type: "email" as FieldType, label: "2. Email Address", required: true, placeholder: "john@example.com" },
      { id: "q3", type: "phone" as FieldType, label: "3. Phone Number", required: false, placeholder: "(555) 123-4567" },
      { id: "q4", type: "dropdown" as FieldType, label: "4. What type of project are you looking for?", required: true, options: ["Website Design", "Mobile App", "Branding", "Marketing"], placeholder: "Select project type" },
      { id: "q5", type: "radio" as FieldType, label: "5. What is your estimated budget?", required: false, options: ["Under $1,000", "$1,000 - $5,000", "$5,000+"] },
      { id: "q6", type: "checkboxes" as FieldType, label: "6. Which services are you interested in?", required: false, options: ["UI/UX Design", "Frontend Development", "Backend Development"] },
      { id: "q7", type: "long_text" as FieldType, label: "7. Please provide any additional details about your project", required: false, placeholder: "Tell us about your goals..." }
    ]
  }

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
          <div className="p-8">
            <FormRenderer schema={mockSchema} />
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Powered by Byteforge ClientHub
        </p>
      </div>
    </div>
  )
}
