import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://iranzi.spriteteam.com"),
  title: "Response Iranzi | Software Engineer in Kampala",
  description:
    "Response Iranzi, software engineer in Kampala studying at Makerere. Builder of Orch and Nuru, open-source contributor, open to remote full-stack and backend roles.",
  applicationName: "Response Iranzi Portfolio",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "5SrRczB8byldqqc8QIOzYydEYGQmumQYX14DMlpbb_M",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "Response Iranzi",
    "software engineer Kampala",
    "Makerere University",
    "Kampala software developer",
    "Orch student productivity app",
    "student software projects",
    "open source contributor",
    "remote backend developer Uganda",
  ],
  openGraph: {
    type: "website",
    url: "/",
    title: "Response Iranzi | Software Engineer in Kampala",
    description: "I measure systems before I trust them. Builder of Orch and Nuru, studying software engineering at Makerere University.",
    images: [{
      url: "/images/response-iranzi.jpg",
      alt: "Response Iranzi, software engineer in Kampala",
      width: 952,
      height: 1280,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Response Iranzi | Software Engineer in Kampala",
    description: "I measure systems before I trust them. Builder of Orch and Nuru in Kampala.",
    images: ["/images/response-iranzi.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f1f6fb",
};

const themeScript = `try { const saved = localStorage.getItem("theme"); document.documentElement.dataset.theme = saved === "light" || saved === "dark" ? saved : "light"; } catch { document.documentElement.dataset.theme = "light"; }`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://iranzi.spriteteam.com/#website",
      url: "https://iranzi.spriteteam.com/",
      name: "Response Iranzi",
      description:
        "Portfolio of Response Iranzi, a software engineer in Kampala, Uganda, studying at Makerere University.",
      inLanguage: "en",
      publisher: { "@id": "https://iranzi.spriteteam.com/#person" },
      image: { "@id": "https://iranzi.spriteteam.com/#portrait" },
    },
    {
      "@type": "WebPage",
      "@id": "https://iranzi.spriteteam.com/#webpage",
      url: "https://iranzi.spriteteam.com/",
      name: "Response Iranzi | Software Engineer in Kampala",
      isPartOf: { "@id": "https://iranzi.spriteteam.com/#website" },
      primaryImageOfPage: { "@id": "https://iranzi.spriteteam.com/#portrait" },
      mainEntity: { "@id": "https://iranzi.spriteteam.com/#person" },
    },
    {
      "@type": "ImageObject",
      "@id": "https://iranzi.spriteteam.com/#portrait",
      url: "https://iranzi.spriteteam.com/images/response-iranzi.jpg",
      contentUrl: "https://iranzi.spriteteam.com/images/response-iranzi.jpg",
      width: 952,
      height: 1280,
      caption: "Response Iranzi, software engineer in Kampala",
    },
    {
      "@type": "Person",
      "@id": "https://iranzi.spriteteam.com/#person",
      name: "Response Iranzi",
      alternateName: "Iranzi Response",
      url: "https://iranzi.spriteteam.com/",
      image: { "@id": "https://iranzi.spriteteam.com/#portrait" },
      jobTitle: "Software engineer",
      email: "mailto:iranziresponse@gmail.com",
      knowsAbout: ["Python", "TypeScript", "JavaScript", "SQLite", "Docker", "GitHub Actions", "OCR", "Open source software"],
      affiliation: { "@type": "CollegeOrUniversity", name: "Makerere University" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kampala",
        addressCountry: "UG",
      },
      sameAs: [
        "https://github.com/iranziresponse",
        "https://www.linkedin.com/in/response-iranzi-428136382",
        "https://x.com/responseiranzi",
        "https://www.instagram.com/responseiranzi",
        "https://www.facebook.com/responseiranzi",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
