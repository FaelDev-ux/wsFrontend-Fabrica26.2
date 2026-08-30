"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isHeroes = pathname.startsWith("/heroes");

  return (
    <header className="sticky top-0 z-50 flex h-24 items-center bg-transparent px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between rounded-3xl border border-white/10  px-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-8">
        <Link
          href="/"
          className="text-xl font-black tracking-tight text-white sm:text-2xl"
        >
          Omini<span className="text-primary">Pedia</span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-2"
        >
          <Button
            asChild
            variant="ghost"
            size="sm"
            className={cn(
              "rounded-full px-4 font-bold text-slate-200 hover:bg-white/10 hover:text-primary",
              isHome && "bg-white/10 text-primary"
            )}
          >
            <Link href="/">Início</Link>
          </Button>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className={cn(
              "rounded-full px-4 font-bold text-slate-200 hover:bg-white/10 hover:text-primary",
              isHeroes && "bg-white/10 text-primary"
            )}
          >
            <Link href="/heroes">Heróis</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
