import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    template: "%s",
    default: "trying to nextjs app",
  },
  keywords: ["Next.js", "React", "JavaScript"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <section>
          <Navbar />
        </section>
        <main className="min-h-[calc(100vh-88px)] w-11/12 mx-auto">
          {children}
        </main>
        <section>
          <Footer />
        </section>
      </body>
    </html>
  );
}
