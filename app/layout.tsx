import type { Metadata } from "next";
import "./globals.css";
import "./usecase-scene.css";
import "./workspace.css";
import "./closing.css";
import "./mobile.css";
import "./section-headings.css";
import Navbar from "./components/Navbar";
import { themeInitializationScript } from "./lib/theme-script";

export const metadata: Metadata = {
  icons: { icon: "/sendlyt-brand-v2/app-icon.svg", apple: "/sendlyt-brand-v2/app-icon.svg" },
  title: "Sendlyte | SMS & Email for Your Business",
  description: "Connect with customers through SMS and email. Explore Sendlyte messaging tools, API integration, and business communication workflows.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head><script id="theme-initialization" dangerouslySetInnerHTML={{ __html: themeInitializationScript }} /></head>
      <body className="min-h-full flex flex-col">
        {/* Navbar is now properly nested inside the body */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-surface focus:px-5 focus:py-3 focus:text-accent">Skip to content</a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
