import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Caveat } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-caveat", display: "swap" });

const title = "Nitin Bela — Performance Marketing & Digital Marketing Trainer";
const description =
  "Meta Certified Digital Marketing Associate and Senior Digital Marketing Trainer in Dehradun. Learn Meta Ads, Google Ads, SEO and social media marketing with hands-on, campaign-first training.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nitinbela.com"),
  title,
  description,
  keywords: [
    "performance marketing trainer",
    "digital marketing trainer",
    "digital marketing course Dehradun",
    "Meta Ads training",
    "Google Ads training",
    "SEO training",
    "social media marketing course",
    "Nitin Bela",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://nitinbela.com",
    images: [{ url: "/nitin.png", width: 2048, height: 2048, alt: "Nitin Bela" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/nitin.png"] },
  alternates: { canonical: "https://nitinbela.com" },
};

export const viewport: Viewport = {
  themeColor: "#fafaf7",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nitin Bela",
  url: "https://nitinbela.com",
  image: "https://nitinbela.com/nitin.png",
  jobTitle: "Performance Marketing & Digital Marketing Trainer",
  worksFor: { "@type": "Organization", name: "Brillica Services" },
  address: { "@type": "PostalAddress", addressLocality: "Dehradun", addressRegion: "Uttarakhand", addressCountry: "IN" },
  hasCredential: "Meta Certified Digital Marketing Associate",
  knowsAbout: ["Performance Marketing", "Meta Ads", "Google Ads", "SEO", "Social Media Marketing", "MERN Stack"],
  sameAs: ["https://www.linkedin.com/in/nitin-bela-26b302122/"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${caveat.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
