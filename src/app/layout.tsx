import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://asimshirinov.me"),
  title: "Asim Shirinov",
  description:
    "Asim Shirinov studies computer engineering at Clarkson University. Machine learning research, projects and contact links.",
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
      "Asim Shirinov studies computer engineering at Clarkson University. Machine learning research, projects and contact links.",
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
      "Asim Shirinov studies computer engineering at Clarkson University. Machine learning research, projects and contact links.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sourceSans.variable}>
      <body
        className="font-sans bg-white text-neutral-900 antialiased"
      >
        <main className="max-w-[740px] mx-auto px-5 pt-8 pb-10 sm:px-6 sm:py-6 min-h-dvh flex flex-col sm:justify-center gap-4 sm:gap-8">
          {children}
        </main>
      </body>
    </html>
  );
}
