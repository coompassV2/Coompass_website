
import { Header } from "@/components/home/Header";
import { ReactNode } from "react";

interface PageLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  textColor?: string;
  hideCallToAction?: boolean;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Use the default Header (no variant prop, no bg wrapper) */}
      <Header />
      
      <div className="relative flex-1">
        {/* Main content positioned in front of the background */}
        <main className="relative z-10 flex-1">
          {/* Removed duplicated title and subtitle overlay */}
          {children}
        </main>
      </div>
    </div>
  );
}
