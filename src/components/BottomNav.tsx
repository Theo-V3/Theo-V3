"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Trophy, PlusCircle, User } from "lucide-react";
import clsx from "clsx";

const tabs = [
  { href: "/", icon: Home, label: "Accueil" },
  { href: "/bets", icon: Trophy, label: "Paris" },
  { href: "/create", icon: PlusCircle, label: "Créer" },
  { href: "/profile", icon: User, label: "Profil" },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-apple-gray-4 safe-bottom">
      <div className="max-w-lg mx-auto px-4 flex items-center justify-around h-16">
        {tabs.map(({ href, icon: Icon, label }) => {
          const active = path === href;
          return (
            <Link key={href} href={href} className="flex flex-col items-center gap-0.5 px-3 py-1">
              <Icon
                size={24}
                strokeWidth={active ? 2.5 : 1.8}
                className={clsx(
                  "transition-colors",
                  active ? "text-apple-blue" : "text-apple-gray-1"
                )}
              />
              <span
                className={clsx(
                  "text-[10px] font-medium transition-colors",
                  active ? "text-apple-blue" : "text-apple-gray-1"
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
