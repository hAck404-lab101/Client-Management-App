import { FormBuilder } from "@/components/forms/form-builder"

const initialData = {
  title: "Website Intake Form",
  description: "Standard questions for new website projects.",
  fields: [
    { id: "1", type: "short_text" as const, label: "Company Name", required: true, placeholder: "Acme Corp" },
    { id: "2", type: "email" as const, label: "Contact Email", required: true, placeholder: "contact@acme.com" },
    { id: "3", type: "dropdown" as const, label: "Project Budget", required: false, options: ["$1k - $5k", "$5k - $10k", "$10k+"] }
  ]
}

export default function EditFormPage({ params }: { params: { id: string } }) {
  // In a real app, you would fetch the form data based on params.id
  return <FormBuilder initialData={initialData} />
}
