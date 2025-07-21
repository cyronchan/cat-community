import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"

export default function CommunityPage() {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-xl font-semibold">Community Forum</h1>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
          <section className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Create New Post</CardTitle>
                <CardDescription>Share your thoughts or ask a question to the community.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="post-title">Title</Label>
                  <Input id="post-title" placeholder="e.g., My cat loves new toy!" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="post-content">Content</Label>
                  <Textarea id="post-content" placeholder="Write your post here..." rows={5} />
                </div>
                <Button className="w-full">Publish Post</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Forum Categories</CardTitle>
                <CardDescription>Browse posts by category.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start">
                  General Discussion
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Health & Wellness
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Training Tips
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Adoption Stories
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Product Reviews
                </Button>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Recent Posts</h2>
            <div className="grid gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User Avatar" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">My cat just learned a new trick!</CardTitle>
                    <CardDescription>Posted by John Doe on 2024-07-18</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p>
                    I'm so excited! My cat, Whiskers, finally learned to high-five. It took a lot of patience and
                    treats, but it was worth it! Any tips for teaching new tricks?
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm">
                      Like (15)
                    </Button>
                    <Button variant="outline" size="sm">
                      Comment (3)
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User Avatar" />
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">Best cat food for sensitive stomachs?</CardTitle>
                    <CardDescription>Posted by Alice Smith on 2024-07-17</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p>
                    My cat has a very sensitive stomach and I'm struggling to find a cat food that doesn't upset her.
                    Does anyone have recommendations for brands or ingredients to look for?
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm">
                      Like (22)
                    </Button>
                    <Button variant="outline" size="sm">
                      Comment (8)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
        <footer className="border-t bg-background p-4 text-center text-sm text-gray-500 md:p-6">
          <p>© 2024 CatLife Community. All rights reserved.</p>
        </footer>
      </SidebarInset>
    </div>
  )
}
