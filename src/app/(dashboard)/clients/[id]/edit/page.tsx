import { ClientForm } from "@/components/clients/client-form"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function EditClientPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="shrink-0">
          <Link href={`/clients/${params.id}`}>
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Client</h1>
          <p className="text-muted-foreground">
            Update the client's information.
          </p>
        </div>
      </div>

      <div className="bg-background rounded-md border shadow-sm p-6">
        <ClientForm />
      </div>
    </div>
  )
}
