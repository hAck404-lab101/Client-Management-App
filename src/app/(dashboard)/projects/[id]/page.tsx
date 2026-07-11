import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, Edit, Calendar, DollarSign, Clock, CheckCircle2, User } from "lucide-react"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"

const project = {
  id: "1",
  name: "New Project",
  client: "Client Name",
  clientId: "1",
  status: "planning",
  progress: 0,
  dueDate: "TBD",
  budget: "$0",
  description: "Project description goes here.",
  startDate: "TBD"
}

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="shrink-0">
          <Link href="/projects">
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <div className="flex-1 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
            <Badge variant="default" className="capitalize">{project.status.replace("_", " ")}</Badge>
          </div>
          <Button variant="outline" asChild>
            <Link href={`/projects/${params.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Project
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1 space-y-6">
          <div className="bg-background rounded-md border shadow-sm p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-lg border-b pb-2 mb-4">Project Details</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Client:</span>
                <Link href={`/clients/${project.clientId}`} className="font-medium hover:underline text-primary">
                  {project.client}
                </Link>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Timeline:</span>
                <span className="font-medium">{project.startDate} - {project.dueDate}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Budget:</span>
                <span className="font-medium">{project.budget}</span>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold">Overall Progress</span>
                <span className="font-medium">{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-2" />
            </div>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-2">
          <Tabs defaultValue="tasks" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0">
              <TabsTrigger value="tasks" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                Tasks & Milestones
              </TabsTrigger>
              <TabsTrigger value="files" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                Files
              </TabsTrigger>
              <TabsTrigger value="notes" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                Notes & Activity
              </TabsTrigger>
            </TabsList>
            
            <div className="mt-6 bg-background rounded-md border shadow-sm p-6 min-h-[400px]">
              <TabsContent value="tasks" className="m-0 space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-lg">Project Tasks</h3>
                  <Button size="sm">Add Task</Button>
                </div>
                
                <div className="space-y-3">
                  <div className="p-8 text-center border rounded-md border-dashed">
                    <p className="text-muted-foreground text-sm">No tasks created yet.</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="files" className="m-0">
                <h3 className="font-semibold text-lg mb-4">Project Files</h3>
                <p className="text-muted-foreground text-sm">No files uploaded yet.</p>
              </TabsContent>
              
              <TabsContent value="notes" className="m-0">
                <h3 className="font-semibold text-lg mb-4">Activity Log</h3>
                <p className="text-muted-foreground text-sm">No recent activity.</p>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
