"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNavBar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", icon: "home", label: "Inicio" },
    { href: "/biblioteca", icon: "menu_book", label: "Biblioteca" },
    { href: "/simulador", icon: "model_training", label: "Simulador" },
    { href: "/progreso", icon: "analytics", label: "Progreso" },
    { href: "/sparring", icon: "psychology", label: "Sparring" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-between items-stretch h-20 bg-[#1b1b1b]/70 backdrop-blur-xl z-50 shadow-[0px_-24px_48px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center p-4 h-full flex-1 transition-all duration-200 ${
              isActive 
                ? "text-[#b6c4ff] bg-[#0057ff] translate-y-[-2px]" 
                : "text-[#434656] hover:text-[#b6c4ff]"
            }`}
          >
            <span
              className="material-symbols-outlined mb-1"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            <span className="font-label text-[10px] font-bold uppercase tracking-widest">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
