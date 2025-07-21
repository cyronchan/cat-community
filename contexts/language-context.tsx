"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { toast } from "sonner"

type Language = "en" | "zh"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string, params?: Record<string, string>) => string
}

const translations = {
  en: {
    // Navigation
    navigation: "Navigation",
    quick_access: "Quick Access",
    more: "More",
    view_project: "View Project",
    share_project: "Share Project",
    delete_project: "Delete Project",

    // User Menu
    upgrade_to_pro: "Upgrade to Pro",
    account: "Account",
    billing: "Billing",
    notifications: "Notifications",
    log_out: "Log Out",

    // Main Navigation Items
    "health_&_care": "Health & Care",
    health_dashboard: "Health Dashboard",
    ai_assistant: "AI Assistant",
    health_journey: "Health Journey",
    community: "Community",
    feed: "Feed",
    groups: "Groups",
    events: "Events",
    adoption: "Adoption",
    browse_cats: "Browse Cats",
    my_applications: "My Applications",
    favorites: "Favorites",
    settings: "Settings",
    general: "General",
    team: "Team",
    limits: "Limits",

    // Quick Access Projects
    my_cat_profile: "My Cat Profile",
    health_records: "Health Records",
    local_vets: "Local Vets",

    // Landing Page
    welcome_to_catlife: "Welcome to CatLife Community",
    connecting_cat_lovers: "Connecting Cat Lovers Across Hong Kong",
    landing_description:
      "Join Hong Kong's premier cat community. Get expert health advice, connect with fellow cat parents, and find your perfect feline companion through our trusted adoption network.",
    get_started: "Get Started",
    learn_more: "Learn More",

    // Features
    ai_powered_health: "AI-Powered Health Assistant",
    health_feature_desc:
      "Get instant, personalized health advice for your cat with our advanced AI assistant trained on veterinary knowledge.",
    vibrant_community: "Vibrant Community",
    community_feature_desc:
      "Connect with thousands of cat lovers in Hong Kong. Share experiences, ask questions, and build lasting friendships.",
    trusted_adoption: "Trusted Adoption Network",
    adoption_feature_desc:
      "Find your perfect companion through our network of verified shelters and rescue organizations across Hong Kong.",

    // Testimonials
    testimonials: "What Cat Parents Say",
    testimonial_1:
      "CatLife's AI assistant helped me identify my cat's health issue early. The community support has been incredible!",
    testimonial_2:
      "I found my rescue cat through CatLife's adoption network. The process was smooth and the follow-up care amazing.",
    testimonial_3:
      "The health tracking features and local vet recommendations have made caring for my senior cat so much easier.",

    // CTA
    ready_to_join: "Ready to Join Our Community?",
    cta_description: "Start your journey with CatLife today and give your feline friend the best care possible.",
    join_now: "Join Now",

    // Auth Pages
    sign_in: "Sign In",
    sign_up: "Sign Up",
    create_account: "Create Account",
    welcome_back: "Welcome back",
    sign_in_description: "Enter your credentials to access your CatLife account",
    join_community: "Join our community",
    sign_up_description: "Create your account to start your cat care journey",
    email: "Email",
    password: "Password",
    confirm_password: "Confirm Password",
    full_name: "Full Name",
    phone_number: "Phone Number",
    user_type: "I am a...",
    cat_parent: "Cat Parent",
    potential_adopter: "Potential Adopter",
    volunteer: "Volunteer",
    veterinarian: "Veterinarian",
    forgot_password: "Forgot your password?",
    no_account: "Don't have an account?",
    have_account: "Already have an account?",
    sign_in_here: "Sign in here",
    sign_up_here: "Sign up here",
    remember_me: "Remember me",
    show_password: "Show password",
    hide_password: "Hide password",

    // Form Placeholders
    enter_email: "Enter your email",
    enter_password: "Enter your password",
    enter_full_name: "Enter your full name",
    enter_phone: "Enter your phone number",

    // Language
    language: "Language",
    english: "English",
    traditional_chinese: "繁體中文",
    language_changed: "Language changed to English",

    // Common
    loading: "Loading...",
    submit: "Submit",
    cancel: "Cancel",
    save: "Save",
    edit: "Edit",
    delete: "Delete",
    close: "Close",
    back: "Back",
    next: "Next",
    previous: "Previous",
    search: "Search",
    filter: "Filter",
    sort: "Sort",

    // Dashboard
    dashboard: "Dashboard",
    welcome_user: "Welcome, {name}",
    overview: "Overview",
    recent_activity: "Recent Activity",

    // Health
    health: "Health",
    medical_records: "Medical Records",
    vaccinations: "Vaccinations",
    medications: "Medications",
    appointments: "Appointments",

    // Profile
    profile: "Profile",
    my_profile: "My Profile",
    edit_profile: "Edit Profile",
    cat_information: "Cat Information",
    personal_information: "Personal Information",
  },
  zh: {
    // Navigation
    navigation: "導航",
    quick_access: "快速存取",
    more: "更多",
    view_project: "查看項目",
    share_project: "分享項目",
    delete_project: "刪除項目",

    // User Menu
    upgrade_to_pro: "升級至專業版",
    account: "帳戶",
    billing: "帳單",
    notifications: "通知",
    log_out: "登出",

    // Main Navigation Items
    "health_&_care": "健康護理",
    health_dashboard: "健康儀表板",
    ai_assistant: "AI 助手",
    health_journey: "健康歷程",
    community: "社群",
    feed: "動態",
    groups: "群組",
    events: "活動",
    adoption: "領養",
    browse_cats: "瀏覽貓咪",
    my_applications: "我的申請",
    favorites: "我的最愛",
    settings: "設定",
    general: "一般",
    team: "團隊",
    limits: "限制",

    // Quick Access Projects
    my_cat_profile: "我的貓咪檔案",
    health_records: "健康記錄",
    local_vets: "附近獸醫",

    // Landing Page
    welcome_to_catlife: "歡迎來到 CatLife 社群",
    connecting_cat_lovers: "連結香港各地的愛貓人士",
    landing_description:
      "加入香港首屈一指的貓咪社群。獲得專業健康建議，與貓友們交流，並透過我們值得信賴的領養網絡找到您的完美貓伴侶。",
    get_started: "開始使用",
    learn_more: "了解更多",

    // Features
    ai_powered_health: "AI 智能健康助手",
    health_feature_desc: "透過我們基於獸醫知識訓練的先進 AI 助手，為您的貓咪獲得即時、個人化的健康建議。",
    vibrant_community: "活躍社群",
    community_feature_desc: "與香港數千名愛貓人士聯繫。分享經驗、提出問題，建立持久的友誼。",
    trusted_adoption: "可信賴的領養網絡",
    adoption_feature_desc: "透過我們遍布香港的認證收容所和救援組織網絡，找到您的完美伴侶。",

    // Testimonials
    testimonials: "貓家長的心聲",
    testimonial_1: "CatLife 的 AI 助手幫助我及早發現了我家貓咪的健康問題。社群的支持真的很棒！",
    testimonial_2: "我透過 CatLife 的領養網絡找到了我的救援貓。整個過程很順利，後續照護也很棒。",
    testimonial_3: "健康追蹤功能和當地獸醫推薦讓照顧我的老貓變得容易多了。",

    // CTA
    ready_to_join: "準備加入我們的社群了嗎？",
    cta_description: "今天就開始您的 CatLife 之旅，為您的貓咪朋友提供最好的照護。",
    join_now: "立即加入",

    // Auth Pages
    sign_in: "登入",
    sign_up: "註冊",
    create_account: "建立帳戶",
    welcome_back: "歡迎回來",
    sign_in_description: "輸入您的憑證以存取您的 CatLife 帳戶",
    join_community: "加入我們的社群",
    sign_up_description: "建立您的帳戶，開始您的貓咪照護之旅",
    email: "電子郵件",
    password: "密碼",
    confirm_password: "確認密碼",
    full_name: "全名",
    phone_number: "電話號碼",
    user_type: "我是...",
    cat_parent: "貓家長",
    potential_adopter: "潛在領養者",
    volunteer: "志工",
    veterinarian: "獸醫",
    forgot_password: "忘記密碼？",
    no_account: "還沒有帳戶？",
    have_account: "已經有帳戶？",
    sign_in_here: "在此登入",
    sign_up_here: "在此註冊",
    remember_me: "記住我",
    show_password: "顯示密碼",
    hide_password: "隱藏密碼",

    // Form Placeholders
    enter_email: "輸入您的電子郵件",
    enter_password: "輸入您的密碼",
    enter_full_name: "輸入您的全名",
    enter_phone: "輸入您的電話號碼",

    // Language
    language: "語言",
    english: "English",
    traditional_chinese: "繁體中文",
    language_changed: "語言已切換至繁體中文",

    // Common
    loading: "載入中...",
    submit: "提交",
    cancel: "取消",
    save: "儲存",
    edit: "編輯",
    delete: "刪除",
    close: "關閉",
    back: "返回",
    next: "下一步",
    previous: "上一步",
    search: "搜尋",
    filter: "篩選",
    sort: "排序",

    // Dashboard
    dashboard: "儀表板",
    welcome_user: "歡迎，{name}",
    overview: "概覽",
    recent_activity: "最近活動",

    // Health
    health: "健康",
    medical_records: "醫療記錄",
    vaccinations: "疫苗接種",
    medications: "藥物",
    appointments: "預約",

    // Profile
    profile: "檔案",
    my_profile: "我的檔案",
    edit_profile: "編輯檔案",
    cat_information: "貓咪資訊",
    personal_information: "個人資訊",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("catlife-language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "zh")) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("catlife-language", lang)

    // Show toast notification
    const message = lang === "en" ? "Language changed to English" : "語言已切換至繁體中文"
    toast.success(message)
  }

  const t = (key: string, params?: Record<string, string>): string => {
    let translation = translations[language][key as keyof (typeof translations)[typeof language]] || key

    // Handle parameter substitution
    if (params && typeof translation === "string") {
      Object.entries(params).forEach(([param, value]) => {
        translation = translation.replace(`{${param}}`, value)
      })
    }

    return translation
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
