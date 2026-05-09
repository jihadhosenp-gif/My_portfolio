import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/Animation/SmoothScroll";
import CustomCursor from "@/components/Animation/CustomCursor";
import LoadingScreen from "@/components/Animation/LoadingScreen";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Mahadi | Full Stack Developer Portfolio",
  description: "I build exceptional digital experiences with modern technologies. Focused on clean code, great design and performance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans bg-dark-bg text-gray-300 antialiased selection:bg-accent-purple selection:text-white overflow-x-hidden relative`}
      >
        <LoadingScreen />
        <CustomCursor />
        
        {/* Ambient Background Elements */}
        <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent-purple/10 blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent-cyan/10 blur-[120px] animate-pulse [animation-delay:2s]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}


