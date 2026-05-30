import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "./_components/Nav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "mikux.org",
    template: "%s · mikux.org",
  },
  description: "Personal developer hub — projects, live services, experiments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#0D0F12] text-[#E2E8F0] antialiased">
        <Nav />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-[#2A3038] py-4 px-6 text-[#64748B] text-xs font-mono flex justify-between items-center">
          <span>mikux.org</span>
          <span>built with next.js</span>
        </footer>
      </body>
    </html>
  );
}
