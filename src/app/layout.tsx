import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://receipt.alexcretu.com/"),
  title: "GitHub Receipt, your profile as a store receipt",
  description:
    "Your GitHub profile, printed like a store receipt. Type a username and download it.",
  authors: [{ name: "Alex Cretu", url: "https://alexcretu.com" }],
  openGraph: {
    type: "website",
    siteName: "GitHub Receipt",
    images: [{ url: "/og.jpg", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://rybbit.alexcretu.com/api/script.js?siteId=ca2ef94bfffb"
        ></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
      <footer className="text-center text-sm text-gray-500 py-4 fixed bottom-0 w-full">
        Made with ❤️ by <a href="https://alexcretu.com">Alex Cretu</a>
      </footer>
    </html>
  );
}
