"use client"

import { useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

export default function SettingsPage() {
  const [isSending, setIsSending] = useState(false)
  const [isSavingProfile, setIsSavingProfile] = useState(false)
  const [isSavingCompany, setIsSavingCompany] = useState(false)
  const [isSavingPrefs, setIsSavingPrefs] = useState(false)
  const [isSavingSmsConfig, setIsSavingSmsConfig] = useState(false)

  const handleSendSMS = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      toast.success("SMS sent successfully to client via sms.gonlinesites.com/app")
    }, 1000)
  }

  const handleSaveProfile = () => {
    setIsSavingProfile(true)
    setTimeout(() => {
      setIsSavingProfile(false)
      toast.success("Profile saved successfully.")
    }, 800)
  }

  const handleSaveCompany = () => {
    setIsSavingCompany(true)
    setTimeout(() => {
      setIsSavingCompany(false)
      toast.success("Company details updated.")
    }, 800)
  }

  const handleSavePrefs = () => {
    setIsSavingPrefs(true)
    setTimeout(() => {
      setIsSavingPrefs(false)
      toast.success("Notification preferences saved.")
    }, 800)
  }

  const handleSaveSmsConfig = () => {
    setIsSavingSmsConfig(true)
    setTimeout(() => {
      setIsSavingSmsConfig(false)
      toast.success("SMS configuration saved.")
    }, 800)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and application preferences.
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="company">Company</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="sms">SMS Integration</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>
                Update your personal details and public profile.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="Admin" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="User" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="admin@byteforge.com" />
              </div>
              <Button onClick={handleSaveProfile} isLoading={isSavingProfile}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="company">
          <Card>
            <CardHeader>
              <CardTitle>Company Details</CardTitle>
              <CardDescription>
                This information will be displayed on invoices and client portals.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" defaultValue="Byteforge LLC" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input id="website" defaultValue="https://byteforge.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea id="address" defaultValue="123 Tech Lane, Suite 100&#10;San Francisco, CA 94105" />
              </div>
              <Button onClick={handleSaveCompany} isLoading={isSavingCompany}>Update Company Info</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose what updates you want to receive.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between space-x-2">
                <div className="flex flex-col space-y-1">
                  <Label>New Form Submissions</Label>
                  <span className="text-sm text-muted-foreground">Receive an email when a client submits a form.</span>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between space-x-2">
                <div className="flex flex-col space-y-1">
                  <Label>Payment Received</Label>
                  <span className="text-sm text-muted-foreground">Get notified when an invoice is paid.</span>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between space-x-2">
                <div className="flex flex-col space-y-1">
                  <Label>Daily Digest</Label>
                  <span className="text-sm text-muted-foreground">Receive a daily summary of tasks and meetings.</span>
                </div>
                <Switch />
              </div>
              <Button onClick={handleSavePrefs} isLoading={isSavingPrefs}>Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing">
          <Card>
            <CardHeader>
              <CardTitle>Subscription</CardTitle>
              <CardDescription>
                Manage your payment methods and subscription plan.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border p-4 bg-muted/50">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">Pro Plan</h4>
                    <p className="text-sm text-muted-foreground">Next billing date: Nov 1, 2026</p>
                  </div>
                  <div className="font-bold text-lg">$29/mo</div>
                </div>
              </div>
              <div className="mt-4 flex gap-4">
                <Button variant="outline">Update Payment Method</Button>
                <Button variant="destructive">Cancel Subscription</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sms">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>SMS Gateway Configuration</CardTitle>
                <CardDescription>
                  Configure your API key to send SMS using sms.gonlinesites.com/app
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="smsApiKey">API Key</Label>
                  <Input id="smsApiKey" type="password" placeholder="Enter your API key" defaultValue="sk_test_123456789" />
                </div>
                <Button onClick={handleSaveSmsConfig} isLoading={isSavingSmsConfig}>Save Configuration</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Send SMS to Client</CardTitle>
                <CardDescription>
                  Manually send an update to a client.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSendSMS} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="smsClient">Select Client</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select client" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem disabled value="none">No clients available</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smsMessage">Message</Label>
                    <Textarea 
                      id="smsMessage" 
                      placeholder="Type your message here..." 
                      className="min-h-[100px]"
                      required
                    />
                  </div>
                  <Button type="submit" disabled={isSending}>
                    {isSending ? "Sending..." : "Send SMS"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
