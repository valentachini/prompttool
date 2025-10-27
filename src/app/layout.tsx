import "./globals.css";
import type { Metadata } from "next";
import Nav from "../components/Nav";
import Image from "next/image";

export const metadata: Metadata = { title: "PromptTool", description: "Markdown + Markmap playground" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-slate-950 text-slate-200">
        <header className="sticky top-0 z-50">
          <div className="relative bg-slate-950/95 border-b border-white/10">
            <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-fuchsia-500/60 via-indigo-400/60 to-cyan-400/60" />
              <div className="mx-auto max-w-6xl px-4 h-14 flex items-center">
                <div className="flex items-center gap-2">
                  <div className="font-bold">PromptTool
                     
                  </div>
                </div>
                <div className="ml-auto">
                  <Nav />                
                </div>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
