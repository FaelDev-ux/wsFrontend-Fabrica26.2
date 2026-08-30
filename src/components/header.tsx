import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="border-b  bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-black">
          OminiPedia
        </Link>

        <nav aria-label="Nav principal">
          <Button asChild variant="outline" className="mr-2 p-4 font-bold">
            <Link href="/">Início</Link>
          </Button>
          <Button asChild className="p-4 font-bold">
            <Link href="/heroes">Heróis</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
