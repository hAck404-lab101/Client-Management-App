import { ChevronLeft, ExternalLink, MoreHorizontal, Download, Eye } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const form = {
  id: "1",
  title: "Website Intake Form",
  description: "Standard questions for new website projects.",
  status: "published",
  token: "frm_12345abcde",
  responses: 3
}

const submissions = [
  {
    id: "101",
    clientName: "Alice Smith",
    clientEmail: "alice@acme.com",
    submittedAt: "2 hours ago",
    status: "reviewed"
  },
  {
    id: "102",
    clientName: "Bob Jones",
    clientEmail: "bob@globex.com",
    submittedAt: "1 day ago",
    status: "new"
  },
  {
    id: "103",
    clientName: "Charlie Brown",
    clientEmail: "charlie@soylent.com",
    submittedAt: "3 days ago",
    status: "reviewed"
  }
]

export default function FormDetailsPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="shrink-0">
            <Link href="/forms">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">{form.title}</h1>
              <Badge variant={form.status === "published" ? "default" : "secondary"} className="capitalize">
                {form.status}
              </Badge>
            </div>
            <p className="text-muted-foreground">
              {form.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {form.status === "published" && (
            <Button variant="outline" asChild>
              <a href={`/f/${form.token}`} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                View Public Link
              </a>
            </Button>
          )}
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="bg-background rounded-md border shadow-sm">
        <div className="p-4 border-b bg-muted/20">
          <h2 className="font-semibold text-lg">Submissions ({form.responses})</h2>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map((sub) => (
              <TableRow key={sub.id}>
                <TableCell className="font-medium">{sub.clientName}</TableCell>
                <TableCell>{sub.clientEmail}</TableCell>
                <TableCell className="text-muted-foreground">{sub.submittedAt}</TableCell>
                <TableCell>
                  <Badge variant={sub.status === "new" ? "default" : "outline"} className="capitalize">
                    {sub.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" /> View answers
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        Delete submission
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
