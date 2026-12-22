import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://asimshirinov.me"),
  title: "Asim Shirinov",
  description:
    "Asim Shirinov — Computer Engineering student at Clarkson University. Explore projects and research in machine learning & PFAS detection.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Asim Shirinov",
    description:
      "Asim Shirinov — Computer Engineering student at Clarkson University. Explore projects and research in machine learning & PFAS detection.",
    url: "https://asimshirinov.me",
    siteName: "Asim Shirinov",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Asim Shirinov",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Asim Shirinov",
    description:
      "Asim Shirinov — Computer Engineering student at Clarkson University. Explore projects and research in machine learning & PFAS detection.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${atkinson.variable} font-sans bg-[#fbfbf9] text-slate-800 antialiased min-h-screen selection:bg-blue-200 selection:text-blue-900`}
      >
        <main className="max-w-[760px] mx-auto px-4 sm:px-6 py-4 sm:py-6 min-h-dvh flex flex-col justify-center gap-4 sm:gap-12">
          {children}
        </main>
      </body>
    </html>
  );
}
