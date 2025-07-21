import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"

export default function AIAssistantPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">AI Assistant</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle>Cat Care AI Assistant</CardTitle>
              <CardDescription>
                Get personalized advice and insights for your cat's health and well-being.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex flex-col gap-2 p-4 bg-gray-50 dark:bg-gray-800 rounded-md h-64 overflow-y-auto">
                  <div className="flex justify-end">
                    <div className="bg-blue-500 text-white p-2 rounded-lg max-w-[70%]">
                      Hi AI, my cat seems a bit lethargic today. What could be wrong?
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-2 rounded-lg max-w-[70%]">
                      I'm sorry to hear that. Lethargy can be a symptom of various issues. Has your cat shown any other
                      symptoms like changes in appetite, vomiting, or diarrhea?
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-blue-500 text-white p-2 rounded-lg max-w-[70%]">
                      No, just lethargy. She's usually very playful.
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Type your message here..." className="flex-1" />
                <Button>Send</Button>
              </div>
            </CardContent>
          </Card>

          <section className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Health Emergency Mode</CardTitle>
                <CardDescription>Get urgent health assessment and immediate vet recommendations.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">Activate Emergency Mode</Button>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  This mode will guide you through a series of questions to assess your cat's condition and provide
                  immediate steps, including contacting emergency vets.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Photo Health Analysis</CardTitle>
                <CardDescription>Upload a photo of your cat for AI-powered health issue detection.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input type="file" accept="image/*" />
                <Button className="w-full">Analyze Photo</Button>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Our AI can analyze visual cues in your cat's photo to detect potential health issues like skin
                  conditions, eye problems, or weight concerns.
                </p>
              </CardContent>
            </Card>
          </section>
        </main>
        <footer className="border-t bg-background p-4 text-center text-sm text-gray-500 md:p-6">
          <p>© 2024 CatLife Community. All rights reserved.</p>
        </footer>
      </SidebarInset>
    </div>
  )
}
