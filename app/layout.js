import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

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
        url: "/og-share-2.jpg",
        width: 1200,
        height: 630,
        alt: "Muhammad Rayyan Masroor, full-stack developer and AI automation engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: ["/og-share-2.jpg"],
  },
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
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
