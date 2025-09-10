import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bus, ShieldCheck, LogIn } from "lucide-react";
import Logo from "@/components/common/logo";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col items-center text-center mb-12">
        <Logo className="h-16 w-16 mb-4 text-primary" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground font-headline">
          Welcome to College Bus Tracker
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          Your reliable partner in school transportation. Live tracking, attendance, and peace of mind for parents and administrators.
        </p>
      </div>

      <div className="absolute top-4 right-4">
        <Button asChild variant="outline">
          <Link href="/parent">
            <LogIn className="mr-2 h-4 w-4" />
            Log In
          </Link>
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card className="transform hover:scale-105 transition-transform duration-300">
          <CardHeader className="items-center text-center">
            <div className="p-3 bg-primary/10 rounded-full mb-2">
              <Bus className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">Parent Portal</CardTitle>
            <CardDescription>
              Track your child's bus in real-time and view attendance.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild size="lg" className="w-full md:w-auto">
              <Link href="/parent">Enter Parent Dashboard</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transform hover:scale-105 transition-transform duration-300">
          <CardHeader className="items-center text-center">
            <div className="p-3 bg-accent/10 rounded-full mb-2">
               <ShieldCheck className="h-8 w-8 text-accent" />
            </div>
            <CardTitle className="font-headline">Admin Dashboard</CardTitle>
            <CardDescription>
              Manage drivers, routes, and monitor the entire fleet.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild size="lg" variant="secondary" className="w-full md:w-auto">
              <Link href="/admin">Enter Admin Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <footer className="mt-16 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} College Bus Tracker. All rights reserved.</p>
      </footer>
    </main>
  );
}
