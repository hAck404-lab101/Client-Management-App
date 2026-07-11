import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentClients } from "@/components/dashboard/recent-clients"
import { RecentActivities } from "@/components/dashboard/recent-activities"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back to Byteforge ClientHub. Here's an overview of your business.
        </p>
      </div>
      
      <StatsCards />
      
      <div className="grid gap-6 md:grid-cols-4">
        <RecentClients />
        <RecentActivities />
      </div>
    </div>
  )
}
