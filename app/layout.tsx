import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Sandeep Monkolla | Software Engineer & Builder";
const description = "Software engineer building thoughtful products at the intersection of frontend engineering, AI and cloud. Explore selected work, projects and the journey of Sandeep Monkolla.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://sandeep-monkolla-portfolio.vercel.app"),
  applicationName: "Sandeep Monkolla — Portfolio",
  keywords: ["Sandeep Monkolla", "Software Engineer", "React", "TypeScript", "Next.js", "AWS", "AI", "Frontend Engineer", "Bengaluru"],
  authors: [{name: "Sandeep Monkolla"}],
  creator: "Sandeep Monkolla",
  openGraph: {type: "website", locale: "en_IN", title, description, siteName: "Sandeep Monkolla", url: "/"},
  twitter: {card: "summary_large_image", title, description},
  robots: {index: true, follow: true}
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080c16" };

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
