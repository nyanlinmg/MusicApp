import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import { AppProvider } from "@/Provider/AppProvider";
import Header from "@/components/Header";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MTune | Trending music",
  description: "Discover trending music on MTune.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#101014] text-white">
        <AppProvider>
          <TooltipProvider>
            <Header />
            <main>{children}</main>
            <Toaster />
          </TooltipProvider>
        </AppProvider>
      </body>
    </html>
  );
}
