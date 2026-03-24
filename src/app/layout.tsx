import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "STRATEGIST_OS | Negociador PRO",
  description: "Sparring y formación en negociación basado en la metodología BorgIA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} bg-[#131313] font-body text-on-surface antialiased min-h-screen architect-grid pb-24`}
      >
        <div className="fixed inset-0 bg-noise pointer-events-none z-0"></div>
        <TopAppBar />
        <main className="relative z-10 pt-24 px-6 max-w-7xl mx-auto">
          {children}
        </main>
        <BottomNavBar />
        
        {/* FAB for Main Action - Mobile only */}
        <div className="fixed bottom-24 right-6 z-40 md:hidden">
          <button className="w-14 h-14 bg-[#0057FF] shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] flex items-center justify-center text-white active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-2xl font-bold">add</span>
          </button>
        </div>
      </body>
    </html>
  );
}
