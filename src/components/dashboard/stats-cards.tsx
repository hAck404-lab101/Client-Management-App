"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FolderKanban, FileText, CreditCard } from "lucide-react"

// In a real app, this data would come from the server
const stats = [
  {
    title: "Total Clients",
    value: "24",
    description: "+2 from last month",
    icon: Users,
  },
  {
    title: "Active Projects",
    value: "12",
    description: "4 awaiting your review",
    icon: FolderKanban,
  },
  {
    title: "Pending Forms",
    value: "3",
    description: "2 expiring soon",
    icon: FileText,
  },
  {
    title: "Outstanding Payments",
    value: "$4,500",
    description: "Across 3 invoices",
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
