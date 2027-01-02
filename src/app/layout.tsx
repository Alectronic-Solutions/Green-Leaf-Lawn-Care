import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Onest } from "next/font/google";
import "./globals.css";
import "./reveal.css";
import "./lines.css";
import "./scroll.css";
import { site } from "@/config/site";
import { DemoChat } from "@/components/site/DemoChat";
import DemoNotice from "./DemoNotice";
import SampleBar, { SAMPLE_BAR_JS } from '@/components/site/sample-bar';
import ThankYou from '@/components/site/ThankYou';

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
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
  themeColor: "#c9ec54",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { ga4Id, plausibleDomain } = site.analytics;
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
      </head>
      <body className={`${onest.variable} ${bricolage.variable} font-sans antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <SampleBar />
        {children}
        <DemoNotice />
        <ThankYou />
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
            "--chat-radius": "10px",
            "--chat-font": "var(--font-onest), system-ui, sans-serif",
            "--chat-head-font": "var(--font-bricolage), system-ui, sans-serif",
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
