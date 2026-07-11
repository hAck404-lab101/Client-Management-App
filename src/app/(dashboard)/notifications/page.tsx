import { Button } from "@/components/ui/button"
import { Bell, Check, FileText, DollarSign, Calendar, MessageSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const notifications: any[] = []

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
        {notifications.length === 0 ? (
          <div className="p-12 text-center border rounded-md border-dashed bg-background">
            <Bell className="h-8 w-8 mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-muted-foreground font-medium">No notifications yet.</p>
            <p className="text-sm text-muted-foreground mt-1">When you have new activity, it will show up here.</p>
          </div>
        ) : (
          notifications.map((notification) => {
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
          })
        )}
      </div>
    </div>
  )
}
