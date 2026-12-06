import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";
import Script from "next/script";
import { ThemeProvider } from "next-themes";

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  icons: {
    icon: "https://ilcors.dev/memojis/7e539d2c025d7d4e48fbd6607da77b48-sticker.png",
  },
  authors: {
    name: "Luca Corsetti",
    url: "https://www.linkedin.com/in/lucacorsettidev",
  },
  keywords: [
    "software engineer",
    "full-stack developer",
    "frontend developer",
    "backend developer",
    "Rust developer",
    "TypeScript developer",
    "JavaScript developer",
    "cloud computing",
    "web development",
    "Bologna Italy",
  ],
  twitter: {
    card: "summary_large_image",
    site: "@llcors",
    creator: "@llcors",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    countryName: "Italy",
    images:
      "https://ilcors.dev/memojis/7e539d2c025d7d4e48fbd6607da77b48-sticker.png",
    siteName: "Luca Corsetti personal website",
    description: "A software engineer from Italy, Bologna.",
    url: "https://ilcors.dev",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <head>
        <Script src="https://sa.ilcors.dev/latest.js" data-collect-dnt="true" />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
