"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircleIcon, AudioLines, Loader2 } from "lucide-react";
import { useLoginUser } from "@/hooks/userhook";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate, isPending, isError, error, isSuccess } = useLoginUser();

  function handleLogin(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    mutate({ email, password });
  }

  function resetForm() {
    setEmail("");
    setPassword("");
  }

  return (
    <main className="relative isolate mx-auto flex w-full max-w-xl justify-center px-4 py-12 sm:py-16">
      <div className="pointer-events-none absolute inset-x-8 top-12 -z-10 h-72 rounded-full bg-violet-600/20 blur-3xl" />

      <Card className="w-full overflow-hidden rounded-3xl border border-violet-300/15 bg-[#17151f]/95 py-0 text-white shadow-[0_28px_90px_-35px_rgba(124,58,237,0.65)] backdrop-blur-xl">
        <CardHeader className="gap-5 px-6 pt-8 sm:px-9 sm:pt-10">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-950/50">
            <AudioLines size={23} aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold tracking-[0.25em] text-violet-300 uppercase">Welcome back</p>
            <CardTitle className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Sign in to MTune
            </CardTitle>
            <CardDescription className="text-sm leading-6 text-zinc-400">
              Pick up where your music left off.
            </CardDescription>
          </div>

          {isSuccess && (
            <Alert className="border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
              <AlertCircleIcon />
              <AlertTitle>Login successful</AlertTitle>
              <AlertDescription className="text-emerald-200">You’re logged in. Enjoy listening.</AlertDescription>
            </Alert>
          )}

          {isError && (
            <Alert variant="destructive" className="border-rose-400/25 bg-rose-400/10 text-rose-200">
              <AlertCircleIcon />
              <AlertTitle>Login failed</AlertTitle>
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          )}
        </CardHeader>

        <form onSubmit={handleLogin}>
          <CardContent className="space-y-5 px-6 pt-7 sm:px-9">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-medium text-zinc-200">Email address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.currentTarget.value)}
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="h-12 rounded-xl border-white/10 bg-black/25 px-4 text-white placeholder:text-zinc-500 focus-visible:border-violet-400 focus-visible:ring-violet-500/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="font-medium text-zinc-200">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.currentTarget.value)}
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className="h-12 rounded-xl border-white/10 bg-black/25 px-4 text-white placeholder:text-zinc-500 focus-visible:border-violet-400 focus-visible:ring-violet-500/20"
              />
            </div>
          </CardContent>

          <CardFooter className="mt-7 flex-col gap-3 border-t border-white/10 bg-white/[0.025] px-6 py-6 sm:px-9">
            <Button
              type="submit"
              disabled={isPending}
              className="h-12 w-full rounded-xl bg-linear-to-r from-violet-600 via-violet-500 to-fuchsia-500 text-base font-semibold text-white shadow-lg shadow-violet-950/40 transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              {isPending ? <><Loader2 className="animate-spin" /> Signing in...</> : "Sign in"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              disabled={isPending}
              className="h-11 w-full rounded-xl border-white/10 bg-transparent text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              Reset
            </Button>
            <p className="mt-2 text-center text-sm text-zinc-400">
              New to MTune?{" "}
              <Link href="/register" className="font-semibold text-violet-300 transition hover:text-fuchsia-300 hover:underline">
                Create an account
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
