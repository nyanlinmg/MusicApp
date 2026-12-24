"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertCircleIcon, Image as ImageIcon, Loader2 } from "lucide-react";
import { useRegisterUser } from "@/hooks/userhook";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState("");
  const { mutate, isPending, isError, error, isSuccess } = useRegisterUser();

  function handleRegister(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    mutate({ name, username, email, password, image });
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setImage(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function resetForm() {
    setName("");
    setUsername("");
    setEmail("");
    setPassword("");
    setImage("");
  }

  return (
    <div className="relative isolate mx-auto mb-10 mt-10 w-full max-w-xl px-4 sm:mt-16 before:absolute before:-inset-5 before:-z-10 before:rounded-[2.5rem] before:bg-linear-to-br before:from-violet-500/20 before:via-fuchsia-500/10 before:to-cyan-400/10 before:blur-3xl before:content-['']">
      <Card className="overflow-hidden border border-white/10 bg-[#17151f]/95 py-0 text-white shadow-[0_32px_100px_-35px_rgba(124,58,237,0.6)] backdrop-blur-2xl">
        <CardHeader className="px-6 pt-8 pb-5 sm:px-9 sm:pt-10">
          <CardTitle className="font-heading text-3xl font-semibold tracking-tight text-white">Create your new account</CardTitle>
          <CardDescription className="mt-1 max-w-sm text-sm leading-6 text-zinc-400">
            Enter the details below to register.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-6 pb-7 sm:px-9">
          {isSuccess && (
            <Alert className="mb-5 border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
              <AlertCircleIcon />
              <AlertTitle>Account created</AlertTitle>
              <AlertDescription className="text-emerald-200">
                Your account was created successfully.
              </AlertDescription>
            </Alert>
          )}

          {isError && (
            <Alert variant="destructive" className="mb-5 border-rose-400/25 bg-rose-400/10 text-rose-200">
              <AlertCircleIcon />
              <AlertTitle>Registration failed</AlertTitle>
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          )}

          <form id="register-form" onSubmit={handleRegister} className="space-y-5 sm:space-y-6">
            <div className="flex justify-center">
              <Label htmlFor="image-upload" className="group flex size-24 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-violet-300/40 bg-linear-to-br from-violet-500/20 to-fuchsia-400/10 text-violet-200 shadow-lg shadow-violet-950/30 transition duration-300 hover:scale-105 hover:border-violet-300 hover:shadow-violet-500/20">
                {image ? (
                  <Image src={image} alt="Profile preview" width={96} height={96} unoptimized className="size-full object-cover" />
                ) : (
                  <span className="flex flex-col items-center gap-1 transition group-hover:scale-105">
                    <ImageIcon size={24} />
                    <span className="text-xs">Photo</span>
                  </span>
                )}
              </Label>
              <Input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="name" className="text-sm font-semibold tracking-wide text-zinc-200">Name</Label>
              <Input id="name" value={name} onChange={(event) => setName(event.target.value)} required autoComplete="name" placeholder="Enter your name" className="h-12 rounded-xl border-white/10 bg-black/25 px-4 text-white placeholder:text-zinc-500 focus-visible:border-violet-400 focus-visible:ring-violet-500/20" />
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="username" className="text-sm font-semibold tracking-wide text-zinc-200">Username</Label>
              <Input id="username" value={username} onChange={(event) => setUsername(event.target.value)} required autoComplete="username" placeholder="Enter your username" className="h-12 rounded-xl border-white/10 bg-black/25 px-4 text-white placeholder:text-zinc-500 focus-visible:border-violet-400 focus-visible:ring-violet-500/20" />
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="email" className="text-sm font-semibold tracking-wide text-zinc-200">Email</Label>
              <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" placeholder="you@example.com" className="h-12 rounded-xl border-white/10 bg-black/25 px-4 text-white placeholder:text-zinc-500 focus-visible:border-violet-400 focus-visible:ring-violet-500/20" />
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="password" className="text-sm font-semibold tracking-wide text-zinc-200">Password</Label>
              <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} autoComplete="new-password" placeholder="At least 8 characters" className="h-12 rounded-xl border-white/10 bg-black/25 px-4 text-white placeholder:text-zinc-500 focus-visible:border-violet-400 focus-visible:ring-violet-500/20" />
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex-col gap-3 border-t border-white/10 bg-white/2.5 px-6 py-6 sm:px-9">
          <Button type="submit" form="register-form" disabled={isPending} className="h-12 w-full rounded-xl bg-linear-to-r from-violet-600 via-violet-500 to-fuchsia-500 text-base font-semibold text-white shadow-lg shadow-violet-950/40 transition duration-300 hover:-translate-y-0.5 hover:brightness-110">
            {isPending ? <><Loader2 className="animate-spin" /> Creating account...</> : "Register"}
          </Button>
          <Button type="reset" form="register-form" variant="outline" disabled={isPending} onClick={resetForm} className="h-11 w-full rounded-xl border-white/10 bg-transparent text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white">
            Reset
          </Button>
          <p className="mt-2 text-sm text-zinc-400">
            Already have an account? <a href="/login" className="font-semibold text-violet-300 transition hover:text-fuchsia-300 hover:underline">Log in</a>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
