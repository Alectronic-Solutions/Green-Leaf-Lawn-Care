import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Fraunces } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { DemoChat } from "@/components/site/DemoChat";
import DemoNotice from "./DemoNotice";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Lawn Care in ${site.address.city}, ${site.address.region}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  category: "Lawn Care Services",
  manifest: `${site.basePath}/site.webmanifest`,
  formatDetection: { telephone: false },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#26492f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { ga4Id, plausibleDomain } = site.analytics;
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${fraunces.variable} font-sans antialiased`}>
        {children}
        <DemoNotice />
        <DemoChat
          site="green-leaf"
          name="Green Leaf"
          note="AI assistant for a fictional lawn company. It can make mistakes, and it cannot book a visit."
          greeting="Hi! Tell me your lot size or what your lawn looks like, and I'll give you a price or a next step."
          starters={["What does a 1/2 acre cost to mow?", "My lawn is patchy. What now?", "When should I aerate?"]}
          base={site.basePath}
          pages={{
            "/quote": "the quote form",
            "/services": "the Services page",
            "/service-areas": "the Service Areas page",
            "/faq": "the FAQ",
            "/contact": "the Contact page",
          }}
          theme={{
            "--chat-main": "#26492f",
            "--chat-on-main": "#fdfbf4",
            "--chat-paper": "#fdfcf7",
            "--chat-card": "#e6eedd",
            "--chat-ink": "#14261b",
            "--chat-line": "rgb(20 38 27 / 0.25)",
            "--chat-radius": "16px",
            "--chat-font": "var(--font-geist-sans), system-ui, sans-serif",
            "--chat-head-font": "var(--font-fraunces), Georgia, serif",
            "--chat-lift": "3.6rem",
          }}
        />
        {ga4Id && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga4Id}');`}
            </Script>
          </>
        )}
        {plausibleDomain && (
          <Script defer data-domain={plausibleDomain} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
