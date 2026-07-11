import { Button } from "@/components/ui/button"
import { Bell, Check, FileText, DollarSign, Calendar, MessageSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const notifications = [
  {
    id: "1",
    type: "form",
    title: "New Form Submission",
    message: "Alice Smith submitted 'Website Intake Form'",
    time: "10 minutes ago",
    unread: true,
    icon: FileText,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    id: "2",
    type: "payment",
    title: "Payment Received",
    message: "Globex Inc paid invoice INV-2026-002 ($6,000.00)",
    time: "2 hours ago",
    unread: true,
    icon: DollarSign,
    color: "text-green-500",
    bg: "bg-green-500/10"
  },
  {
    id: "3",
    type: "meeting",
    title: "Meeting Reminder",
    message: "Project Kickoff with Acme Corp starts in 30 minutes",
    time: "1 day ago",
    unread: false,
    icon: Calendar,
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    id: "4",
    type: "message",
    title: "New Comment",
    message: "Bob Jones left a comment on 'Design Mockups V2'",
    time: "2 days ago",
    unread: false,
    icon: MessageSquare,
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  }
]

export default function NotificationsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">
            Stay updated on your clients and projects.
          </p>
        </div>
        <Button variant="outline">
          <Check className="mr-2 h-4 w-4" />
          Mark all as read
        </Button>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => {
          const Icon = notification.icon
          return (
            <Card key={notification.id} className={`transition-colors ${notification.unread ? "bg-muted/30 border-primary/20" : ""}`}>
              <CardContent className="p-4 flex items-start gap-4">
                <div className={`mt-1 p-2 rounded-full ${notification.bg}`}>
                  <Icon className={`h-5 w-5 ${notification.color}`} />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <p className={`font-medium ${notification.unread ? "text-foreground" : "text-muted-foreground"}`}>
                        {notification.title}
                      </p>
                      {notification.unread && (
                        <Badge className="h-5 px-1.5 text-[10px] uppercase tracking-wider">New</Badge>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{notification.message}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
