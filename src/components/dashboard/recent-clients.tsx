"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const recentClients: any[] = []

export function RecentClients() {
  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Clients</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/clients">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {recentClients.length > 0 ? (
            recentClients.map((client) => (
              <div key={client.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src="" />
                    <AvatarFallback>{client.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium leading-none">{client.name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{client.contact}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge variant={
                    client.status === "active" ? "default" :
                    client.status === "lead" ? "secondary" :
                    client.status === "completed" ? "outline" :
                    "destructive"
                  } className="capitalize">
                    {client.status.replace("_", " ")}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{client.date}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">No recent clients.</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
