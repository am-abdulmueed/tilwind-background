"use client"
import Backgrounds from "@/components/Backgrounds";
import Reset from "@/components/Reset";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [activeTheme, setActiveTheme] = useState(null);

  return (
    <main className="min-h-screen relative">
      {activeTheme ? (
        <div className="fixed inset-0 -z-20 h-full w-full">
            {activeTheme}
        </div>
      ) : (
        <div className="absolute inset-0 -z-20 bg-white dark:bg-neutral-950"></div>
      )}
      
      <div className="py-24 px-6 flex flex-col items-center justify-center text-center space-y-8 relative z-10">
        <div className="bg-white/60 dark:bg-black/60 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl rounded-3xl p-8 md:p-12 w-full max-w-5xl mx-auto space-y-8">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
              New V2.0 Released
            </div>
            <h1 className="max-w-4xl mx-auto text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-6xl lg:text-7xl">
              Beautiful <span className="animate-text-gradient bg-gradient-to-r from-neutral-900 via-slate-500 to-neutral-500 bg-[200%_auto] bg-clip-text text-transparent dark:from-neutral-100 dark:via-slate-400 dark:to-neutral-400">Backgrounds</span> <br className="hidden sm:block" /> for your next project.
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
              A curated collection of modern, copy-paste ready backgrounds. <br className="hidden sm:block"/> Crafted with <span className="font-semibold text-gray-900 dark:text-white">Tailwind CSS</span> for easy integration.
            </p>
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <Button asChild size="lg" className="rounded-full h-12 px-8">
                <Link target="_blank" href="https://github.com/am-abdulmueed/tilwind-background">
                  Star on GitHub
                </Link>
              </Button>
              <div className="h-12 flex items-center">
                 <Reset onReset={() => setActiveTheme(null)} />
              </div>
            </div>
        </div>
      </div>
      <Backgrounds setPreviewTheme={setActiveTheme} />
    </main>
  )
}
