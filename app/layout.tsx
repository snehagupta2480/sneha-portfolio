import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { profile } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const overpass = localFont({ src: "./overpass.woff2", weight: "100 900", variable: "--font" });

const title = `${profile.name}, Software Engineer`;
const description =
  "Final-year Computer Science student at NIT Rourkela and incoming SDE Intern at Amazon. Software engineering, data and ML, and product work.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { type: "website", siteName: profile.name },
  twitter: { card: "summary_large_image" },
};

// Sets the theme before first paint, so dark mode never flashes white.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={overpass.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
