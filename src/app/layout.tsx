import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site, socials } from "@/content/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const displaySerif = Instrument_Serif({ variable: "--font-display-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Daksh Garg",
    "software engineer",
    "AI engineer",
    "machine learning",
    "robotics",
    "ROS2",
    "FastAPI",
    "LLM agents",
    "Amity University",
    "IIT Madras",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: `${site.name} — ${site.role}` }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/images/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#16140f" },
    { media: "(prefers-color-scheme: light)", color: "#f4f0e6" },
  ],
};

/** Applies the saved theme before first paint so there is no flash of the wrong theme. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}${site.photo.src}`,
  jobTitle: "Software Engineering Student — AI & Robotics",
  description: site.description,
  email: `mailto:${site.email}`,
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Amity University, Noida" },
    { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Madras" },
  ],
  knowsAbout: ["Software engineering", "Machine learning", "LLM agents", "Computer vision", "Robotics", "ROS2"],
  knowsLanguage: ["English", "Hindi", "Korean", "French", "Sanskrit"],
  sameAs: socials.filter((s) => s.kind !== "email").map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${displaySerif.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
