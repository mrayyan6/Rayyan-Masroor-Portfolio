import Script from "next/script";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Providers from "@/components/Providers";
import { SITE as SITE_URL, EMAIL, GITHUB, LINKEDIN } from "@/lib/llms";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// New file name every time the image changes: WhatsApp caches the image by its address.
const SITE = "https://www.rayyanmasroor.com";
const TITLE = "Muhammad Rayyan Masroor | Full-Stack Developer & AI Automation Engineer";
const SHARE_TITLE = "Muhammad Rayyan Masroor";
const SHARE_DESCRIPTION = "Full-Stack Developer and AI Automation Engineer. Web apps, ML projects and AI agents.";
const DESCRIPTION =
  "Full-Stack Developer and AI Automation Engineer building production web apps and agentic workflows. Final-year CS student based in Islamabad, Pakistan.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  // The card people see when the link is shared (WhatsApp, LinkedIn, Slack, X).
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Muhammad Rayyan Masroor",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [
      {
        url: "/og-square-2.jpg",
        width: 1200,
        height: 1200,
        alt: "Muhammad Rayyan Masroor, full-stack developer and AI automation engineer",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: ["/og-square-2.jpg"],
  },
};

// Tells search engines and AI tools who this site is about.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Muhammad Rayyan Masroor",
      url: SITE_URL,
      email: EMAIL,
      jobTitle: "Full-Stack Developer and AI Automation Engineer",
      description: DESCRIPTION,
      image: `${SITE_URL}/og-square-2.jpg`,
      address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "FAST National University of Computer and Emerging Sciences (FAST NUCES)",
      },
      knowsAbout: [
        "Next.js", "React", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Tailwind CSS",
        "Python", "Machine learning", "AI agents", "n8n workflow automation", "On-device AI",
      ],
      sameAs: [GITHUB, LINKEDIN],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: TITLE,
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <head>
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                ".reveal,.reveal-child{opacity:1!important;transform:none!important}",
            }}
          />
        </noscript>
      </head>
      <body className="bg-bg text-text-primary font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <Providers>{children}</Providers>
        <Analytics />
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
