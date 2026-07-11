"use client"

import { useState } from "react"
import { Plus, GripVertical, Trash2, Settings2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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

export function FormBuilder() {
  const [title, setTitle] = useState("Untitled Form")
  const [description, setDescription] = useState("")
  const [fields, setFields] = useState<FormField[]>([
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
  )
}
