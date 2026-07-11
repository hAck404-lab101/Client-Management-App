"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FolderKanban, FileText, CreditCard } from "lucide-react"

// In a real app, this data would come from the server
const stats = [
  {
    title: "Total Clients",
    value: "0",
    description: "Ready for your first client",
    icon: Users,
  },
  {
    title: "Active Projects",
    value: "0",
    description: "Start a new project",
    icon: FolderKanban,
  },
  {
    title: "Pending Forms",
    value: "0",
    description: "No pending forms",
    icon: FileText,
  },
  {
    title: "Outstanding Payments",
    value: "$0.00",
    description: "All payments caught up",
    icon: CreditCard,
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
