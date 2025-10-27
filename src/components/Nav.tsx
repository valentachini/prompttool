"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  const item = (href: string, label: string) => {
    const active = pathname === href || (href !== "/" && pathname.startsWith(href));

    return (
      <Link
        href={href}
        className={`px-3 py-1.5 rounded-xl text-sm transition
          ${active
            ? "bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white shadow-sm shadow-indigo-500/20"
            : "text-slate-300 hover:bg-white/5 hover:text-white"
          } focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="ml-auto flex gap-1">
      {item("/", "Home")}
      {item("/editor", "Editor")}
      {item("/tutoriales", "Tutoriales")}
    </nav>
  );
}
