import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, Edit, Mail, Phone, Building, Clock } from "lucide-react"
import Link from "next/link"

// Placeholder data
const client = {
  id: "1",
  firstName: "Alice",
  lastName: "Smith",
  email: "alice@acme.com",
  phone: "(555) 123-4567",
  companyName: "Acme Corp",
  status: "active",
  joinedAt: "Jan 15, 2024",
}

export default function ClientProfilePage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="shrink-0">
          <Link href="/clients">
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <div className="flex-1 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">
              {client.firstName} {client.lastName}
            </h1>
            <Badge variant="default" className="capitalize">{client.status}</Badge>
          </div>
          <Button variant="outline" asChild>
            <Link href={`/clients/${params.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 space-y-6">
          <div className="bg-background rounded-md border shadow-sm p-6 space-y-4">
            <h3 className="font-semibold text-lg border-b pb-2">Contact Info</h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href={`mailto:${client.email}`} className="text-primary hover:underline">
                  {client.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span>{client.companyName}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Client since {client.joinedAt}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2">
          <Tabs defaultValue="projects" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0">
              <TabsTrigger value="projects" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                Projects
              </TabsTrigger>
              <TabsTrigger value="forms" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                Forms
              </TabsTrigger>
              <TabsTrigger value="notes" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                Notes
              </TabsTrigger>
              <TabsTrigger value="files" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                Files
              </TabsTrigger>
            </TabsList>
            <div className="mt-6 bg-background rounded-md border shadow-sm p-6 min-h-[400px]">
              <TabsContent value="projects" className="m-0">
                <h3 className="font-semibold text-lg mb-4">Active Projects</h3>
                <p className="text-muted-foreground text-sm">No active projects found for this client.</p>
              </TabsContent>
              <TabsContent value="forms" className="m-0">
                <h3 className="font-semibold text-lg mb-4">Submitted Forms</h3>
                <p className="text-muted-foreground text-sm">No forms submitted by this client.</p>
              </TabsContent>
              <TabsContent value="notes" className="m-0">
                <h3 className="font-semibold text-lg mb-4">Internal Notes</h3>
                <p className="text-muted-foreground text-sm">No internal notes added yet.</p>
              </TabsContent>
              <TabsContent value="files" className="m-0">
                <h3 className="font-semibold text-lg mb-4">Uploaded Files</h3>
                <p className="text-muted-foreground text-sm">No files uploaded for this client.</p>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
