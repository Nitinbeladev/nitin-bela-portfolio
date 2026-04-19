import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { GlobalBackground } from "@/components/ui/GlobalBackground";
import { CommandMenu } from "@/components/ui/CommandMenu";
import { ThemeProvider } from "@/lib/theme";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const clash = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-clash",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nitin Bela — Web Developer Consultant",
  description:
    "Full-stack web developer and consultant specializing in scalable web applications, cloud deployment, and growth-focused digital solutions.",
  keywords: [
    "web developer consultant",
    "full-stack developer",
    "React developer",
    "Next.js",
    "Node.js",
    "AWS",
    "SEO",
  ],
  openGraph: {
    title: "Nitin Bela — Web Developer Consultant",
    description:
      "Full-stack web developer and consultant specializing in scalable web applications, cloud deployment, and growth-focused digital solutions.",
    type: "website",
    url: "https://nitinbela.com", // Placeholder
  },
  alternates: {
    canonical: "https://nitinbela.com", // Placeholder
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${clash.variable} scroll-smooth`} suppressHydrationWarning>
      {/* Blocking script: sets data-theme BEFORE first paint to avoid flash */}
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');document.documentElement.setAttribute('data-theme',t||'dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased overflow-x-hidden min-h-screen flex flex-col relative">
        <ThemeProvider>
          <GlobalBackground />
          <CommandMenu />
          <CustomCursor />
          <ScrollProgress />
          <Header />
          {/* Added left padding/margin on md+ so text doesn't hit the scroll bar */}
          <div className="md:ml-1.5 flex-1 flex flex-col">
            <main className="flex-1 w-full pt-[100px]">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

