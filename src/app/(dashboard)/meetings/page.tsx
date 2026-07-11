import { Button } from "@/components/ui/button"
import { Plus, Video, MapPin, Calendar as CalendarIcon, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const meetings = [
  {
    id: "1",
    title: "Project Kickoff",
    client: "Acme Corp",
    date: "Tomorrow, Oct 12",
    time: "10:00 AM - 11:00 AM",
    type: "video",
    location: "Google Meet",
    status: "scheduled"
  },
  {
    id: "2",
    title: "Design Review",
    client: "Globex Inc",
    date: "Thursday, Oct 14",
    time: "2:00 PM - 3:00 PM",
    type: "video",
    location: "Zoom",
    status: "scheduled"
  },
  {
    id: "3",
    title: "Initial Consultation",
    client: "Soylent Corp",
    date: "Yesterday",
    time: "1:00 PM - 1:30 PM",
    type: "phone",
    location: "(555) 123-4567",
    status: "completed"
  }
]

export default function MeetingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Meetings</h1>
          <p className="text-muted-foreground">
            Schedule and manage your client appointments and calls.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Schedule Meeting
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {meetings.map((meeting) => (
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
        ))}
      </div>
    </div>
  )
}
