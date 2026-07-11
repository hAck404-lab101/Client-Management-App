"use client"

import { Button } from "@/components/ui/button"
import { Plus, Video, MapPin, Calendar as CalendarIcon, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { useClients } from "@/hooks/use-clients"

const meetings: any[] = []

export default function MeetingsPage() {
  const { clients, isLoading } = useClients()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Meetings</h1>
          <p className="text-muted-foreground">
            Schedule and manage your client appointments and calls.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Schedule Meeting
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Schedule Meeting</DialogTitle>
              <DialogDescription>
                Set up a new client meeting via Google Meet.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Meeting Title</Label>
                <Input id="title" placeholder="e.g. Design Review" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="client">Client</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select client" />
                  </SelectTrigger>
                  <SelectContent>
                    {isLoading ? (
                      <SelectItem disabled value="loading">Loading...</SelectItem>
                    ) : clients.length === 0 ? (
                      <SelectItem disabled value="none">No clients available</SelectItem>
                    ) : (
                      clients.map((c) => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.company_name || `${c.first_name} ${c.last_name}`}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" type="time" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location / Platform</Label>
                <Select defaultValue="google_meet">
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="google_meet">Google Meet</SelectItem>
                    <SelectItem value="zoom">Zoom</SelectItem>
                    <SelectItem value="phone">Phone Call</SelectItem>
                    <SelectItem value="in_person">In Person</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Schedule</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {meetings.length === 0 ? (
          <div className="col-span-full p-8 text-center border rounded-md border-dashed">
            <p className="text-muted-foreground">No meetings scheduled.</p>
          </div>
        ) : (
          meetings.map((meeting) => (
            <Card key={meeting.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{meeting.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{meeting.client}</p>
                  </div>
                  <Badge variant={meeting.status === "scheduled" ? "default" : "secondary"}>
                    {meeting.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <CalendarIcon className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="font-medium">{meeting.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span>{meeting.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    {meeting.type === "video" ? (
                      <Video className="h-4 w-4 text-muted-foreground shrink-0" />
                    ) : (
                      <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                    <span className={meeting.type === "video" ? "text-primary hover:underline cursor-pointer" : ""}>
                      {meeting.location}
                    </span>
                  </div>
                </div>
                
                <div className="mt-6 flex gap-2">
                  {meeting.status === "scheduled" ? (
                    <>
                      <Button variant="outline" className="w-full">Reschedule</Button>
                      <Button className="w-full">Join Now</Button>
                    </>
                  ) : (
                    <Button variant="outline" className="w-full">View Notes</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
