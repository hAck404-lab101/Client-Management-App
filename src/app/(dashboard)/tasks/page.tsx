"use client"

import { Button } from "@/components/ui/button"
import { Plus, CheckSquare, Clock, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useProjects } from "@/hooks/use-projects"

const tasks: any[] = []


export default function TasksPage() {
  const { projects, isLoading: projectsLoading } = useProjects()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground">
            Keep track of your to-dos across all clients and projects.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Task</DialogTitle>
              <DialogDescription>
                Create a new task and assign it to a project.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Task Title</Label>
                <Input id="title" placeholder="e.g. Review designs" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="project">Project</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectsLoading ? (
                      <SelectItem disabled value="loading">Loading...</SelectItem>
                    ) : projects.length === 0 ? (
                      <SelectItem disabled value="none">No projects available</SelectItem>
                    ) : (
                      projects.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input id="dueDate" type="date" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Save Task</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Kanban Board Columns */}
        
        {/* To Do Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between font-medium">
            <h3 className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-muted-foreground" />
              To Do
            </h3>
            <span className="text-muted-foreground text-sm">{tasks.filter(t => t.status === "todo").length}</span>
          </div>
          
          <div className="space-y-3">
            {tasks.filter(t => t.status === "todo").length === 0 ? (
              <div className="p-4 text-center border rounded-md border-dashed">
                <p className="text-muted-foreground text-sm">No tasks</p>
              </div>
            ) : (
              tasks.filter(t => t.status === "todo").map(task => (
                <Card key={task.id} className="cursor-pointer hover:border-primary/50 transition-colors">
                <CardContent className="p-4 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-medium text-sm leading-tight">{task.title}</p>
                    <Badge variant={task.priority === "high" ? "destructive" : "secondary"} className="text-[10px] px-1.5 py-0">
                      {task.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{task.project}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
                    <Clock className="h-3 w-3" />
                    <span>{task.dueDate}</span>
                  </div>
                </CardContent>
              </Card>
              ))
            )}
          </div>
        </div>

        {/* In Progress Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between font-medium">
            <h3 className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              In Progress
            </h3>
            <span className="text-muted-foreground text-sm">{tasks.filter(t => t.status === "in_progress").length}</span>
          </div>
          
          <div className="space-y-3">
            {tasks.filter(t => t.status === "in_progress").length === 0 ? (
              <div className="p-4 text-center border rounded-md border-dashed">
                <p className="text-muted-foreground text-sm">No tasks</p>
              </div>
            ) : (
              tasks.filter(t => t.status === "in_progress").map(task => (
                <Card key={task.id} className="cursor-pointer border-primary/20 bg-primary/5 hover:border-primary/50 transition-colors">
                <CardContent className="p-4 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-medium text-sm leading-tight">{task.title}</p>
                    <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                      {task.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{task.project}</p>
                  <div className="flex items-center gap-2 text-xs font-medium text-primary pt-2 border-t border-primary/10">
                    <AlertCircle className="h-3 w-3" />
                    <span>Due {task.dueDate}</span>
                  </div>
                </CardContent>
              </Card>
              ))
            )}
          </div>
        </div>

        {/* Done Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between font-medium">
            <h3 className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Done
            </h3>
            <span className="text-muted-foreground text-sm">0</span>
          </div>
          
          <div className="rounded-md border border-dashed p-8 text-center bg-muted/20 flex flex-col items-center justify-center">
            <CheckSquare className="h-8 w-8 text-muted-foreground/50 mb-2" />
            <p className="text-sm text-muted-foreground">No completed tasks yet</p>
          </div>
        </div>
        
      </div>
    </div>
  )
}
