import type { Metadata, Viewport } from "next";
import "@fontsource/heebo/300.css";
import "@fontsource/heebo/400.css";
import "@fontsource/heebo/500.css";
import "@fontsource/frank-ruhl-libre/hebrew-500.css";
import "@fontsource/frank-ruhl-libre/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "לירון חן | מעצבת פנים והום סטיילינג למגזר הפרטי והעסקי",
  description:
    "סטודיו לעיצוב פנים והום סטיילינג. עיצוב פנים מוקפד המשלב אסתטיקה, פונקציונליות וסגנון על-זמני המותאם בדיוק עבורכם. לקביעת פגישת ייעוץ.",
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "לירון חן עיצוב פנים",
    images: ["/videos/hero-poster-d.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#151413",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "InteriorDesigner",
  name: "לירון חן סטודיו לעיצוב פנים",
  telephone: "+972-77-2319331",
  email: SITE.email,
  url: SITE.url,
  image: SITE.url + "/videos/hero-poster-d.jpg",
  areaServed: "IL",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <a className="skip" href="#main">
          דלג לתוכן
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
