"use client"

import { useState } from "react"
import { Plus, GripVertical, Trash2, ChevronLeft, Save, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Link from "next/link"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

type FieldType = "short_text" | "long_text" | "email" | "phone" | "number" | "dropdown" | "radio" | "checkboxes"

interface FormField {
  id: string
  type: FieldType
  label: string
  required: boolean
  placeholder?: string
  options?: string[]
}

export function FormBuilder({ initialData }: { initialData?: { title?: string, description?: string, fields?: FormField[] } }) {
  const [title, setTitle] = useState(initialData?.title || "Untitled Form")
  const [description, setDescription] = useState(initialData?.description || "")
  const [fields, setFields] = useState<FormField[]>(initialData?.fields || [
    { id: "1", type: "short_text", label: "Full Name", required: true, placeholder: "John Doe" },
    { id: "2", type: "email", label: "Email Address", required: true, placeholder: "john@example.com" }
  ])

  const addField = (type: FieldType) => {
    const newField: FormField = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      label: "New Field",
      required: false,
    }
    if (["dropdown", "radio", "checkboxes"].includes(type)) {
      newField.options = ["Option 1", "Option 2"]
    }
    setFields([...fields, newField])
  }

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map(f => f.id === id ? { ...f, ...updates } : f))
  }

  const removeField = (id: string) => {
    setFields(fields.filter(f => f.id !== id))
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="shrink-0">
            <Link href="/forms">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{initialData ? "Edit Form" : "Create Form"}</h1>
            <p className="text-muted-foreground">
              {initialData ? "Update your custom form." : "Build a custom form to collect information from clients."}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Eye className="mr-2 h-4 w-4" />
                Preview
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Form Preview</DialogTitle>
                <DialogDescription>
                  This is how your form will appear to clients.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div>
                  <h2 className="text-2xl font-bold">{title || "Untitled Form"}</h2>
                  {description && <p className="text-muted-foreground mt-1">{description}</p>}
                </div>
                <div className="space-y-4">
                  {fields.map((field) => (
                    <div key={field.id} className="space-y-2">
                      <Label>
                        {field.label}
                        {field.required && <span className="text-destructive ml-1">*</span>}
                      </Label>
                      {field.type === "short_text" && <Input placeholder={field.placeholder} />}
                      {field.type === "long_text" && <Input placeholder={field.placeholder} />}
                      {field.type === "email" && <Input type="email" placeholder={field.placeholder} />}
                      {field.type === "phone" && <Input type="tel" placeholder={field.placeholder} />}
                      {field.type === "dropdown" && (
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                          <SelectContent>
                            {field.options?.map((opt, i) => (
                              <SelectItem key={i} value={opt}>{opt}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      {field.type === "radio" && (
                        <div className="space-y-2">
                          {field.options?.map((opt, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className="h-4 w-4 rounded-full border border-primary/50" />
                              <Label className="font-normal">{opt}</Label>
                            </div>
                          ))}
                        </div>
                      )}
                      {field.type === "checkboxes" && (
                        <div className="space-y-2">
                          {field.options?.map((opt, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className="h-4 w-4 rounded border border-primary/50" />
                              <Label className="font-normal">{opt}</Label>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <Button className="w-full">Submit</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Form
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <Input 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              className="text-2xl font-bold border-transparent px-0 hover:border-input focus-visible:ring-0"
              placeholder="Form Title"
            />
            <Input 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              className="text-muted-foreground border-transparent px-0 hover:border-input focus-visible:ring-0"
              placeholder="Form description (optional)"
            />
          </CardHeader>
        </Card>

        <div className="space-y-4">
          {fields.map((field, index) => (
            <Card key={field.id} className="relative group">
              <div className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 cursor-grab">
                <GripVertical className="h-5 w-5 text-muted-foreground" />
              </div>
              <CardContent className="p-6 pl-10 flex gap-4">
                <div className="flex-1 space-y-4">
                  <div className="flex gap-4">
                    <Input 
                      value={field.label}
                      onChange={(e) => updateField(field.id, { label: e.target.value })}
                      className="font-medium"
                      placeholder="Question Title"
                    />
                    <Select 
                      value={field.type} 
                      onValueChange={(val) => updateField(field.id, { type: val as FieldType })}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short_text">Short Text</SelectItem>
                        <SelectItem value="long_text">Long Text</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone</SelectItem>
                        <SelectItem value="dropdown">Dropdown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {["short_text", "long_text", "email", "phone"].includes(field.type) && (
                    <Input 
                      value={field.placeholder || ""}
                      onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                      className="text-sm"
                      placeholder="Placeholder text"
                    />
                  )}

                  {["dropdown", "radio", "checkboxes"].includes(field.type) && field.options && (
                    <div className="space-y-2 pl-4 border-l-2 border-muted">
                      {field.options.map((opt, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full border border-primary/50" />
                          <Input 
                            value={opt}
                            onChange={(e) => {
                              const newOpts = [...field.options!]
                              newOpts[i] = e.target.value
                              updateField(field.id, { options: newOpts })
                            }}
                            className="h-8"
                          />
                        </div>
                      ))}
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-xs"
                        onClick={() => updateField(field.id, { options: [...field.options!, `Option ${field.options!.length + 1}`] })}
                      >
                        <Plus className="h-3 w-3 mr-1" /> Add Option
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col items-center gap-4 border-l pl-4">
                  <Button variant="ghost" size="icon" onClick={() => removeField(field.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                  <div className="flex items-center gap-2 pt-4">
                    <Label className="text-xs">Required</Label>
                    <Switch 
                      checked={field.required}
                      onCheckedChange={(c) => updateField(field.id, { required: c })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle className="text-lg">Add Field</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="justify-start" onClick={() => addField("short_text")}>
              Short Text
            </Button>
            <Button variant="outline" className="justify-start" onClick={() => addField("long_text")}>
              Long Text
            </Button>
            <Button variant="outline" className="justify-start" onClick={() => addField("email")}>
              Email
            </Button>
            <Button variant="outline" className="justify-start" onClick={() => addField("phone")}>
              Phone
            </Button>
            <Button variant="outline" className="justify-start" onClick={() => addField("dropdown")}>
              Dropdown
            </Button>
            <Button variant="outline" className="justify-start" onClick={() => addField("checkboxes")}>
              Checkboxes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
    </div>
  )
}
