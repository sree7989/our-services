import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Study Abroad, PR & Visa Services | VJC Overseas Experts",
    template: "%s | VJC Overseas"
  },
  description: "Get expert help for Study Abroad, PR & Immigration, Resume Marketing, Tourist & Job Seeker Visas, and Air Tickets. Chat with VJC Overseas on WhatsApp for a free eligibility check today.",
  keywords: [
    "study abroad consultants",
    "immigration consultants",
    "PR visa services",
    "resume marketing services",
    "tourist visa consultants",
    "job seeker visa",
    "air ticket booking",
    "overseas consultancy India",
    "visa services near me",
    "WhatsApp visa consultation",
    "Germany opportunity card",
    "Canada PR",
    "Australia visa",
    "VJC Overseas"
  ],
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-white text-gray-900">
        <Navbar />
        {/* Added padding-top (pt-24) so the fixed navbar doesn't cover your content */}
        <main className="min-h-screen pt-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}