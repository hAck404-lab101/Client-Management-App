import { Button } from "@/components/ui/button"
import { Plus, Link as LinkIcon, MoreHorizontal, FileText } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const forms = [
  {
    id: "1",
    title: "Website Intake Form",
    description: "Standard questions for new website projects.",
    status: "published",
    responses: 12,
    lastUpdated: "2 days ago"
  },
  {
    id: "2",
    title: "Client Onboarding",
    description: "General information gathering for new clients.",
    status: "published",
    responses: 45,
    lastUpdated: "1 week ago"
  },
  {
    id: "3",
    title: "Logo Design Brief",
    description: "Specific questions for brand identity projects.",
    status: "draft",
    responses: 0,
    lastUpdated: "Just now"
  }
]

export default function FormsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Forms</h1>
          <p className="text-muted-foreground">
            Create intake forms and questionnaires to share with your clients.
          </p>
        </div>
        <Button asChild>
          <Link href="/forms/new">
            <Plus className="mr-2 h-4 w-4" />
            Create Form
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {forms.map((form) => (
          <Card key={form.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant={form.status === "published" ? "default" : "secondary"} className="capitalize">
                  {form.status}
                </Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              <CardTitle className="mt-2 line-clamp-1">{form.title}</CardTitle>
              <CardDescription className="line-clamp-2">{form.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span>{form.responses} responses</span>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Updated {form.lastUpdated}</span>
              {form.status === "published" && (
                <Button variant="outline" size="sm">
                  <LinkIcon className="mr-2 h-3 w-3" />
                  Copy Link
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
