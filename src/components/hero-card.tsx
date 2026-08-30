import type { Hero } from "@/types/hero";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";

interface HeroCardProps {
  hero: Hero;
}

export function HeroCard({ hero }: HeroCardProps) {
  return (
    <Link
      href={`/heroes/${hero.key}`}
      className="group block h-full"
    >
      <Card className="h-full gap-0 overflow-hidden rounded-sm border-2 border-white/80 bg-white py-0 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <div className="relative aspect-4/5 overflow-hidden bg-sky-100">
          <Image 
            src={hero.portrait}
            alt={`Foto de ${hero.name}`}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 50vw0"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <CardContent className="flex min-h-20 flex-col items-center justify-center gap-1 bg-slate-50 px-3 py-4 text-slate-900">
          <CardTitle className="text-center text-sm font-black uppercase tracking-wide sm:text-base">
            {hero.name}
          </CardTitle>
          <Badge variant="secondary" className="uppercase">
            {hero.role === "tank" ? "Tanque" : hero.role === "damage" ? "Dano" : "Suporte"}
          </Badge>
        </CardContent>
      </Card>
    </Link>
  )
}