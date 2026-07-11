"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
  {
    id: "1",
    action: "Form Submitted",
    description: "Alice Smith submitted 'Website Intake Form'",
    date: "10 mins ago",
    icon: "📄",
  },
  {
    id: "2",
    action: "Payment Received",
    description: "$1,500 received from Globex Inc for milestone 1",
    date: "2 hours ago",
    icon: "💰",
  },
  {
    id: "3",
    action: "Project Created",
    description: "New project 'Mobile App Design' created for Soylent Corp",
    date: "1 day ago",
    icon: "🚀",
  },
  {
    id: "4",
    action: "Meeting Scheduled",
    description: "Kickoff call with Initech set for Friday",
    date: "2 days ago",
    icon: "📅",
  },
]

export function RecentActivities() {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-xl">
                {activity.icon}
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">{activity.action}</p>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {activity.description}
                </p>
                <p className="text-xs text-muted-foreground pt-1">{activity.date}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
