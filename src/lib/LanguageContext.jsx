import { createContext, useContext, useEffect, useMemo, useState } from "react";

const translations = {
  en: {
    product: "Product",
    howItWorks: "How It Works",
    intelligence: "Intelligence",
    about: "About",
    adminControl: "Admin Control",
    login: "Login",
    getStarted: "Get Started",
    signOut: "Sign out",
    adminConsole: "Admin console",
    heroTag: "AI-Powered Business Analytics",
    heroTitle1: "Smarter Insights.",
    heroTitle2: "Stronger Decisions.",
    heroTitle3: "Greater Growth.",
    heroDescription: "Turn your business data into predictions and actionable insights with Optiora. Understand what happened, anticipate what's next, and make smarter decisions for a stronger tomorrow.",
    explore: "Explore Optiora",
    seeHow: "See How It Works",
    builtWith: "Built with",
    searchBusiness: "Search your business...",
    dashboard: "Dashboard",
    sales: "Sales",
    customers: "Customers",
    products: "Products",
    inventory: "Inventory",
    aiInsights: "AI Insights",
    settings: "Settings",
    goodMorning: "Good morning, Ritam!",
    businessStatus: "Here's what's happening with your business.",
    salesGrowth: "Sales growth",
    forecast: "Forecast",
    expectedNextMonth: "Expected next month",
    inventoryAlert: "Inventory alert",
    productsNeedAttention: "3 products need attention",
    comparisonTag: "From Data to Direction",
    comparisonTitle1: "Numbers Don't Tell the",
    comparisonTitle2: "Whole Story.",
    comparisonDescription: "Your business already generates valuable data. Optiora helps you understand the past, explore what's next, and decide where to focus.",
    intelligenceTag: "Inside Optiora",
    intelligenceTitle1: "Turn Raw Data Into",
    intelligenceTitle2: "Meaningful Insight.",
    intelligenceDescription: "Business intelligence shouldn't feel complicated. Optiora brings your information together and helps you explore the patterns behind your business performance.",
    businessTag: "Built for Growing Businesses",
    businessTitle1: "Every Business Is Different.",
    businessTitle2: "Insights Should Be Relevant.",
    businessDescription: "From local shops to growing retail businesses, Optiora helps you explore the information that matters to your operations.",
    predictionTag: "Predictive Analytics",
    predictionTitle1: "Don't Just Look Back.",
    predictionTitle2: "Explore What's Next.",
    predictionDescription: "Machine learning can help uncover patterns in historical data and estimate possible future outcomes, giving you a better starting point for planning.",
    footerCtaTag: "Make smarter business decisions",
    footerCtaTitle: "Ready to understand your business better?",
    footerCtaDescription: "Explore a smarter way to understand your data, predict trends, and discover opportunities for growth with Optiora.",
    company: "Company",
    resources: "Resources",
    supportCenter: "Support Center",
    contactUs: "Contact Us",
    giveFeedback: "Give Feedback",
    documentation: "Documentation",
    privacy: "Privacy",
    terms: "Terms",
    helpSupport: "Help & Support",
    allRightsReserved: "All rights reserved.",
    dashboardTag: "Your Business, Clearly",
    dashboardTitle1: "See What Matters.",
    dashboardTitle2: "Know Where to Focus.",
    dashboardDescription: "Bring essential business metrics, performance trends and AI-powered insights together in one organized view.",
  },
  bn: {
    product: "পণ্য",
    howItWorks: "কীভাবে কাজ করে",
    intelligence: "ইন্টেলিজেন্স",
    about: "আমাদের সম্পর্কে",
    adminControl: "অ্যাডমিন কন্ট্রোল",
    login: "লগইন",
    getStarted: "শুরু করুন",
    signOut: "সাইন আউট",
    adminConsole: "অ্যাডমিন কনসোল",
    heroTag: "এআই-চালিত ব্যবসায়িক বিশ্লেষণ",
    heroTitle1: "আরও স্মার্ট অন্তর্দৃষ্টি।",
    heroTitle2: "শক্তিশালী সিদ্ধান্ত।",
    heroTitle3: "বৃহত্তর প্রবৃদ্ধি।",
    heroDescription: "অপটিওরার সাহায্যে আপনার ব্যবসার ডেটাকে পূর্বাভাস ও কার্যকর অন্তর্দৃষ্টিতে রূপান্তর করুন। কী ঘটেছে বুঝুন, সামনে কী আসতে পারে তা অনুমান করুন এবং আরও শক্তিশালী ভবিষ্যতের জন্য স্মার্ট সিদ্ধান্ত নিন।",
    explore: "অপটিওরা দেখুন",
    seeHow: "কীভাবে কাজ করে দেখুন",
    builtWith: "নির্মিত হয়েছে",
    searchBusiness: "আপনার ব্যবসা খুঁজুন...",
    dashboard: "ড্যাশবোর্ড",
    sales: "বিক্রয়",
    customers: "গ্রাহক",
    products: "পণ্য",
    inventory: "ইনভেন্টরি",
    aiInsights: "এআই ইনসাইট",
    settings: "সেটিংস",
    goodMorning: "শুভ সকাল, রিতম!",
    businessStatus: "আপনার ব্যবসায় বর্তমানে কী ঘটছে।",
    salesGrowth: "বিক্রয় বৃদ্ধি",
    forecast: "পূর্বাভাস",
    expectedNextMonth: "পরের মাসে প্রত্যাশিত",
    inventoryAlert: "ইনভেন্টরি সতর্কতা",
    productsNeedAttention: "৩টি পণ্য দেখার দরকার",
    comparisonTag: "ডেটা থেকে দিকনির্দেশনা",
    comparisonTitle1: "সংখ্যা সব কথা বলে না",
    comparisonTitle2: "সম্পূর্ণ গল্পটি নয়।",
    comparisonDescription: "আপনার ব্যবসাই ইতিমধ্যে গুরুত্বপূর্ণ ডেটা তৈরি করে। অপটিওরা অতীত বুঝতে, সামনে কী হতে পারে তা দেখতে এবং কোথায় মনোযোগ দিতে হবে তা নির্ধারণ করতে সাহায্য করে।",
    intelligenceTag: "অপটিওরার ভিতর",
    intelligenceTitle1: "কাঁচা ডেটাকে বদলে দিন",
    intelligenceTitle2: "গুরুত্বপূর্ণ অন্তর্দৃষ্টিতে।",
    intelligenceDescription: "ব্যবসায়িক বুদ্ধিমত্তা জটিল হওয়া উচিত নয়। অপটিওরা আপনার তথ্য একত্রিত করে ব্যবসায়িক পারফরম্যান্সের প্যাটার্ন বুঝতে সাহায্য করে।",
    businessTag: "বর্ধনশীল ব্যবসার জন্য তৈরি",
    businessTitle1: "প্রতিটি ব্যবসা আলাদা।",
    businessTitle2: "অন্তর্দৃষ্টি হওয়া উচিত প্রাসঙ্গিক।",
    businessDescription: "স্থানীয় দোকান থেকে ক্রমবর্ধমান খুচরা ব্যবসা—অপটিওরা আপনার ব্যবসা পরিচালনার জন্য গুরুত্বপূর্ণ তথ্য বুঝতে সাহায্য করে।",
    predictionTag: "ভবিষ্যদ্বাণীমূলক বিশ্লেষণ",
    predictionTitle1: "শুধু পিছনে তাকাবেন না।",
    predictionTitle2: "সামনের সম্ভাবনা দেখুন।",
    predictionDescription: "মেশিন লার্নিং ঐতিহাসিক ডেটার প্যাটার্ন খুঁজে ভবিষ্যতের সম্ভাব্য ফল অনুমান করতে পারে এবং পরিকল্পনার জন্য আরও ভালো সূচনা দিতে পারে।",
    footerCtaTag: "আরও স্মার্ট ব্যবসায়িক সিদ্ধান্ত নিন",
    footerCtaTitle: "আপনার ব্যবসা আরও ভালোভাবে বুঝতে প্রস্তুত?",
    footerCtaDescription: "ডেটা বুঝতে, প্রবণতা পূর্বাভাস দিতে এবং অপটিওরার মাধ্যমে প্রবৃদ্ধির সুযোগ খুঁজে পেতে আরও স্মার্ট পদ্ধতি দেখুন।",
    company: "কোম্পানি",
    resources: "রিসোর্স",
    supportCenter: "সাপোর্ট সেন্টার",
    contactUs: "যোগাযোগ করুন",
    giveFeedback: "মতামত দিন",
    documentation: "ডকুমেন্টেশন",
    privacy: "গোপনীয়তা",
    terms: "শর্তাবলি",
    helpSupport: "সহায়তা ও সাপোর্ট",
    allRightsReserved: "সর্বস্বত্ব সংরক্ষিত।",
    dashboardTag: "আপনার ব্যবসা, স্পষ্টভাবে",
    dashboardTitle1: "গুরুত্বপূর্ণ বিষয় দেখুন।",
    dashboardTitle2: "কোথায় মনোযোগ দিন জানুন।",
    dashboardDescription: "গুরুত্বপূর্ণ ব্যবসায়িক পরিমাপ, পারফরম্যান্সের প্রবণতা এবং এআই-চালিত অন্তর্দৃষ্টি এক সংগঠিত ভিউতে দেখুন।",
  },
};

const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("optiora-language");
    return saved === "bn" ? "bn" : "en";
  });

  useEffect(() => {
    localStorage.setItem("optiora-language", language);
    document.documentElement.lang = language === "bn" ? "bn" : "en";
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key) => translations[language][key] ?? translations.en[key] ?? key,
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
