"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, CheckCircle2 } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FormSchema, FormField } from "./form-types"

interface FormRendererProps {
  schema: FormSchema
  onSubmit?: (data: Record<string, any>) => void
}

export function FormRenderer({ schema, onSubmit }: FormRendererProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formValues, setFormValues] = useState<Record<string, any>>({})

  const evaluateCondition = (field: FormField) => {
    if (!field.condition) return true
    const depValue = formValues[field.condition.dependentFieldId]
    const condValue = field.condition.value

    const isArray = Array.isArray(depValue)
    const strValue = isArray ? depValue.join(",") : String(depValue || "")

    switch (field.condition.operator) {
      case "equals": 
        if (isArray) return depValue.includes(condValue)
        return strValue === condValue
      case "not_equals": 
        if (isArray) return !depValue.includes(condValue)
        return strValue !== condValue
      case "contains": 
        return strValue.toLowerCase().includes(condValue.toLowerCase())
      default: return true
    }
  }

  const visibleFields = schema.fields.filter(evaluateCondition)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      if (onSubmit) {
        // Only submit visible fields
        const finalData = visibleFields.reduce((acc, field) => {
          acc[field.label] = formValues[field.id]
          return acc
        }, {} as Record<string, any>)
        onSubmit(finalData)
      }
    }, 1500)
  }

  const handleValueChange = (id: string, value: any) => {
    setFormValues(prev => ({ ...prev, [id]: value }))
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-12 text-center">
        <div className="rounded-full bg-green-100 p-3">
          <CheckCircle2 className="h-10 w-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold">Thank You!</h2>
        <p className="text-muted-foreground max-w-md">
          Your information has been successfully submitted. We will review it and get back to you shortly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold">{schema.title || "Untitled Form"}</h2>
        {schema.description && <p className="text-muted-foreground mt-1">{schema.description}</p>}
      </div>

      <div className="space-y-6">
        {visibleFields.map((field) => (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id}>
              {field.label} {field.required && <span className="text-destructive">*</span>}
            </Label>

            {field.type === "short_text" && (
              <Input 
                id={field.id} 
                placeholder={field.placeholder} 
                required={field.required}
                value={formValues[field.id] || ""}
                onChange={(e) => handleValueChange(field.id, e.target.value)}
              />
            )}

            {field.type === "long_text" && (
              <Textarea 
                id={field.id} 
                placeholder={field.placeholder} 
                required={field.required}
                value={formValues[field.id] || ""}
                onChange={(e) => handleValueChange(field.id, e.target.value)}
                className="min-h-[100px]"
              />
            )}

            {field.type === "email" && (
              <Input 
                id={field.id} 
                type="email"
                placeholder={field.placeholder} 
                required={field.required}
                value={formValues[field.id] || ""}
                onChange={(e) => handleValueChange(field.id, e.target.value)}
              />
            )}

            {field.type === "phone" && (
              <Input 
                id={field.id} 
                type="tel"
                placeholder={field.placeholder} 
                required={field.required}
                value={formValues[field.id] || ""}
                onChange={(e) => handleValueChange(field.id, e.target.value)}
              />
            )}

            {field.type === "number" && (
              <Input 
                id={field.id} 
                type="number"
                placeholder={field.placeholder} 
                required={field.required}
                value={formValues[field.id] || ""}
                onChange={(e) => handleValueChange(field.id, e.target.value)}
              />
            )}

            {field.type === "dropdown" && (
              <Select 
                required={field.required}
                value={formValues[field.id]}
                onValueChange={(val) => handleValueChange(field.id, val)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={field.placeholder || "Select an option"} />
                </SelectTrigger>
                <SelectContent>
                  {field.options?.map((opt, i) => (
                    <SelectItem key={i} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {field.type === "radio" && (
              <RadioGroup 
                required={field.required}
                value={formValues[field.id]}
                onValueChange={(val) => handleValueChange(field.id, val)}
              >
                <div className="space-y-2">
                  {field.options?.map((opt, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <RadioGroupItem value={opt} id={`${field.id}-${i}`} />
                      <Label htmlFor={`${field.id}-${i}`} className="font-normal">{opt}</Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            )}

            {field.type === "checkboxes" && (
              <div className="space-y-2">
                {field.options?.map((opt, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`${field.id}-${i}`} 
                      checked={(formValues[field.id] || []).includes(opt)}
                      onCheckedChange={(checked) => {
                        const current = formValues[field.id] || []
                        if (checked) {
                          handleValueChange(field.id, [...current, opt])
                        } else {
                          handleValueChange(field.id, current.filter((val: string) => val !== opt))
                        }
                      }}
                    />
                    <Label htmlFor={`${field.id}-${i}`} className="font-normal">{opt}</Label>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="pt-4">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Submit Form
        </Button>
      </div>
    </form>
  )
}
