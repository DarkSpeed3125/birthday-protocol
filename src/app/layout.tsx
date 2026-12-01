
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Birthday Protocol | A.R.C.",
  description:
    "A classified A.R.C. robotics project. Restore the systems, awaken the prototype, and uncover a very special surprise.",

  applicationName: "Birthday Protocol",

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    title: "Birthday Protocol | A.R.C.",
    description:
      "A special A.R.C. project awaits. Are you ready to begin?",
    siteName: "Birthday Protocol",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Birthday Protocol | A.R.C.",
    description:
      "A special A.R.C. project awaits. Are you ready to begin?",
  },
};

export const viewport: Viewport = {
  themeColor: "#030b19",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
