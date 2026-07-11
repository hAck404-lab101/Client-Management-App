import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, Edit, Calendar, DollarSign, Clock, CheckCircle2, User } from "lucide-react"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"

const project = {
  id: "1",
  name: "E-Commerce Website Redesign",
  client: "Acme Corp",
  clientId: "1",
  status: "in_progress",
  progress: 65,
  dueDate: "Oct 15, 2026",
  budget: "$8,500",
  description: "Complete redesign of the main e-commerce storefront including mobile responsiveness and new checkout flow.",
  startDate: "Sep 01, 2026"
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
                  <div className="flex items-center justify-between p-3 border rounded-md bg-muted/30">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span className="font-medium line-through text-muted-foreground">Initial Design Mockups</span>
                    </div>
                    <Badge variant="outline">Completed</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-md">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">Frontend Development</span>
                    </div>
                    <Badge>In Progress</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-md border-dashed">
                    <div className="flex items-center gap-3">
                      <div className="h-5 w-5 rounded-full border-2 border-muted-foreground" />
                      <span className="font-medium text-muted-foreground">Backend Integration</span>
                    </div>
                    <Badge variant="secondary">To Do</Badge>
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
