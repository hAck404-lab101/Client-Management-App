import { LoginForm } from "@/components/auth/login-form"
import Link from "next/link"
import { Building2 } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="flex flex-col space-y-6 sm:w-[350px]">
      <div className="flex flex-col space-y-2 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Building2 className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email to sign in to your account
        </p>
      </div>
      
      <LoginForm />
      
      <p className="px-8 text-center text-sm text-muted-foreground">
        <Link href="/register" className="hover:text-brand underline underline-offset-4">
          Don&apos;t have an account? Sign Up
        </Link>
      </p>
    </div>
  )
}
