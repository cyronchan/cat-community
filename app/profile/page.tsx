"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Camera, MapPin, Calendar, Heart } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/contexts/language-context"

export default function ProfilePage() {
  const [userProfile, setUserProfile] = useState({
    name: "Sarah Liu",
    email: "sarah.liu@email.com",
    location: "Sha Tin, New Territories",
    joinDate: "August 2023",
    bio: "Cat mom to Whiskers 🐱 Love sharing our journey and connecting with fellow cat parents in Hong Kong!",
  })

  const [catProfile, setCatProfile] = useState({
    name: "Whiskers",
    age: "2",
    breed: "Mixed (Tabby)",
    weight: "4.3",
    adoptionDate: "June 2022",
    adoptionStory:
      "Found Whiskers as a tiny kitten near my apartment building. He was so small and scared, but after some patience and lots of love, he became the most affectionate cat ever!",
    personality: ["Playful", "Affectionate", "Curious"],
    favoriteActivities: ["Chasing feather toys", "Sunbathing", "Watching birds"],
  })

  const { t } = useLanguage()

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">{t("nav.profile")}</h1>
          <p className="text-slate-600 dark:text-slate-300">{t("profile.manage")}</p>
        </div>
      </div>

      <Tabs defaultValue="user" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="user">{t("profile.myProfile")}</TabsTrigger>
          <TabsTrigger value="cat">{t("profile.catProfile")}</TabsTrigger>
        </TabsList>

        <TabsContent value="user" className="space-y-6">
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-white">{t("profile.account")}</CardTitle>
              <CardDescription>{t("profile.updateAccount")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src="/placeholder.svg?height=96&width=96" alt="Profile" />
                    <AvatarFallback className="text-2xl">SL</AvatarFallback>
                  </Avatar>
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute -bottom-2 -right-2 rounded-full bg-transparent"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-white">{userProfile.name}</h3>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mt-1">
                    <MapPin className="w-4 h-4" />
                    {userProfile.location}
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mt-1">
                    <Calendar className="w-4 h-4" />
                    {t("profile.memberSince")} {userProfile.joinDate}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t("common.name")}</Label>
                  <Input
                    id="name"
                    value={userProfile.name}
                    onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t("common.email")}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userProfile.email}
                    onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                    disabled
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">{t("profile.location")}</Label>
                  <Select
                    value={userProfile.location}
                    onValueChange={(value) => setUserProfile({ ...userProfile, location: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="New Territories">{t("profile.newTerritories")}</SelectItem>
                      <SelectItem value="Hong Kong Island">{t("profile.hongKongIsland")}</SelectItem>
                      <SelectItem value="Kowloon">{t("profile.kowloon")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">{t("profile.bio")}</Label>
                <Textarea
                  id="bio"
                  placeholder={t("profile.tellCommunity")}
                  value={userProfile.bio}
                  onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline">{t("common.cancel")}</Button>
                <Button className="bg-blue-500 hover:bg-blue-600">{t("common.save")}</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cat" className="space-y-6">
          <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-white">{t("profile.catInfo")}</CardTitle>
              <CardDescription>{t("profile.updateCat")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src="/placeholder.svg?height=96&width=96" alt="Cat" />
                    <AvatarFallback className="text-2xl">🐱</AvatarFallback>
                  </Avatar>
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute -bottom-2 -right-2 rounded-full bg-transparent"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-white">{catProfile.name}</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {catProfile.age} • {catProfile.breed}
                  </p>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mt-1">
                    <Heart className="w-4 h-4" />
                    {t("profile.adopted")} {catProfile.adoptionDate}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="catName">{t("profile.catName")}</Label>
                  <Input
                    id="catName"
                    value={catProfile.name}
                    onChange={(e) => setCatProfile({ ...catProfile, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="catAge">{t("profile.age")}</Label>
                  <Input
                    id="catAge"
                    type="number"
                    value={catProfile.age}
                    onChange={(e) => setCatProfile({ ...catProfile, age: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="breed">{t("profile.breed")}</Label>
                  <Input
                    id="breed"
                    value={catProfile.breed}
                    onChange={(e) => setCatProfile({ ...catProfile, breed: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">{t("profile.weight")}</Label>
                  <Input
                    id="weight"
                    value={catProfile.weight}
                    onChange={(e) => setCatProfile({ ...catProfile, weight: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adoptionStory">{t("profile.adoptionStory")}</Label>
                <Textarea
                  id="adoptionStory"
                  placeholder={t("profile.tellAdoptionStory")}
                  value={catProfile.adoptionStory}
                  onChange={(e) => setCatProfile({ ...catProfile, adoptionStory: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label>{t("profile.personalityTraits")}</Label>
                <div className="flex flex-wrap gap-2">
                  {catProfile.personality.map((trait, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {trait}
                      <button className="ml-1 text-xs">×</button>
                    </Badge>
                  ))}
                  <Button variant="outline" size="sm">
                    {t("profile.addTrait")}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t("profile.favoriteActivities")}</Label>
                <div className="flex flex-wrap gap-2">
                  {catProfile.favoriteActivities.map((activity, index) => (
                    <Badge key={index} variant="outline" className="flex items-center gap-1">
                      {activity}
                      <button className="ml-1 text-xs">×</button>
                    </Badge>
                  ))}
                  <Button variant="outline" size="sm">
                    {t("profile.addActivity")}
                  </Button>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline">{t("common.cancel")}</Button>
                <Button className="bg-green-500 hover:bg-green-600">{t("profile.saveCatProfile")}</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Premium Features Teaser */}
      <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-200 dark:border-purple-800">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-white">{t("profile.unlockPremium")}</CardTitle>
          <CardDescription>{t("profile.premiumBenefits")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-800 dark:text-white">{t("profile.premiumBenefits")}</h4>
              <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                <li>• {t("profile.adFree")}</li>
                <li>• {t("profile.customAvatars")}</li>
                <li>• {t("profile.healthAnalytics")}</li>
                <li>• {t("profile.prioritySupport")}</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-800 dark:text-white">{t("profile.supportWelfare")}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">{t("profile.premiumHelp")}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Button className="bg-purple-500 hover:bg-purple-600">{t("profile.upgradePremium")}</Button>
            <Button variant="outline">{t("profile.donateShelters")}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
