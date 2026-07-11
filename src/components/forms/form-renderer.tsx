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

export function FormRenderer() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 1500)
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
      <div className="space-y-2">
        <Label htmlFor="q1">1. Full Name <span className="text-destructive">*</span></Label>
        <Input id="q1" placeholder="John Doe" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="q2">2. Email Address <span className="text-destructive">*</span></Label>
        <Input id="q2" type="email" placeholder="john@example.com" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="q3">3. Phone Number</Label>
        <Input id="q3" type="tel" placeholder="(555) 123-4567" />
      </div>

      <div className="space-y-2">
        <Label>4. What type of project are you looking for? <span className="text-destructive">*</span></Label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Select project type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="website">Website Design</SelectItem>
            <SelectItem value="app">Mobile App</SelectItem>
            <SelectItem value="branding">Branding</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label>5. What is your estimated budget?</Label>
        <RadioGroup defaultValue="b1">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="b1" id="b1" />
            <Label htmlFor="b1" className="font-normal">Under $1,000</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="b2" id="b2" />
            <Label htmlFor="b2" className="font-normal">$1,000 - $5,000</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="b3" id="b3" />
            <Label htmlFor="b3" className="font-normal">$5,000+</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <Label>6. Which services are you interested in?</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox id="s1" />
            <Label htmlFor="s1" className="font-normal">UI/UX Design</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="s2" />
            <Label htmlFor="s2" className="font-normal">Frontend Development</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="s3" />
            <Label htmlFor="s3" className="font-normal">Backend Development</Label>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="q7">7. Please provide any additional details about your project</Label>
        <Textarea id="q7" placeholder="Tell us about your goals..." className="min-h-[100px]" />
      </div>

      <div className="pt-4">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Submit Form
        </Button>
      </div>
    </form>
  )
}
