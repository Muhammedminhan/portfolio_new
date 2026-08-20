import type { Metadata } from "next";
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
  title: "Muhammed Minhan M — Full Stack Developer",
  description:
    "Portfolio of Muhammed Minhan M, a Full Stack Developer specializing in Python, Django, React and building scalable web applications.",
  keywords: ["Full Stack Developer", "Python Django Developer", "React Developer", "Web Developer", "Kozhikode"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-[#030712] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
