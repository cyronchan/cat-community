"use client"
import { cn } from "@/lib/utils"

interface CatDecorationsProps {
  className?: string
}

export function FloatingPaws({ className }: CatDecorationsProps) {
  return (
    <div className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}>
      <div className="absolute top-10 left-10 text-blue-200 text-2xl float opacity-30" style={{ animationDelay: "0s" }}>
        🐾
      </div>
      <div
        className="absolute top-20 right-20 text-green-200 text-xl float opacity-30"
        style={{ animationDelay: "1s" }}
      >
        🐾
      </div>
      <div
        className="absolute bottom-20 left-20 text-purple-200 text-lg float opacity-30"
        style={{ animationDelay: "2s" }}
      >
        🐾
      </div>
      <div
        className="absolute bottom-10 right-10 text-pink-200 text-2xl float opacity-30"
        style={{ animationDelay: "3s" }}
      >
        🐾
      </div>
    </div>
  )
}

export function CatSilhouettes({ className }: CatDecorationsProps) {
  return (
    <div className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}>
      <div className="absolute top-1/4 left-5 text-slate-200 dark:text-slate-700 text-8xl opacity-10 cat-wiggle">
        🐱
      </div>
      <div className="absolute bottom-1/4 right-5 text-slate-200 dark:text-slate-700 text-6xl opacity-10 float">😸</div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-slate-200 dark:text-slate-700 text-4xl opacity-5">
        😻
      </div>
    </div>
  )
}

export function HeartTrail({ className }: CatDecorationsProps) {
  return (
    <div className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}>
      <div className="absolute top-16 left-1/4 text-pink-200 text-sm float opacity-40" style={{ animationDelay: "0s" }}>
        💕
      </div>
      <div
        className="absolute top-32 left-1/3 text-red-200 text-xs float opacity-40"
        style={{ animationDelay: "0.5s" }}
      >
        ❤️
      </div>
      <div className="absolute top-48 left-1/2 text-pink-200 text-sm float opacity-40" style={{ animationDelay: "1s" }}>
        💖
      </div>
      <div
        className="absolute top-64 left-2/3 text-red-200 text-xs float opacity-40"
        style={{ animationDelay: "1.5s" }}
      >
        💝
      </div>
    </div>
  )
}

export function CatDecorations() {
  return (
    <>
      {/* Subtle paw prints */}
      <div className="absolute top-10 left-10 opacity-10">
        <img src="/placeholder.svg?height=50&width=50" alt="Paw print" className="h-12 w-12" />
      </div>
      <div className="absolute bottom-20 right-20 opacity-10 rotate-45">
        <img src="/placeholder.svg?height=50&width=50" alt="Paw print" className="h-12 w-12" />
      </div>
      {/* Yarn ball */}
      <div className="absolute bottom-5 left-1/4 opacity-20 animate-spin-slow">
        <img src="/placeholder.svg?height=80&width=80" alt="Yarn ball" className="h-20 w-20" />
      </div>
      {/* Fish bone */}
      <div className="absolute top-1/3 right-1/4 opacity-15">
        <img src="/placeholder.svg?height=60&width=60" alt="Fish bone" className="h-16 w-16" />
      </div>
    </>
  )
}
