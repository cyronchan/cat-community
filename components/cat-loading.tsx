import { Cat } from "lucide-react"

export function CatLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="flex flex-col items-center space-y-4">
        <Cat className="h-16 w-16 animate-bounce text-purple-600" />
        <p className="text-lg font-medium text-gray-700 dark:text-gray-300">Loading CatLife...</p>
      </div>
    </div>
  )
}
