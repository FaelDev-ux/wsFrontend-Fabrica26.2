import type { Hero } from "@/types/hero";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";

interface HeroCardProps {
  hero: Hero;
}

export function HeroCard({ hero }: HeroCardProps) {
  return (
    <Link href={`/heroes/${hero.key}`} className="w-full">
      <Card className="w-full">
        <Image
          src={hero.portrait}
          alt={`Foto de ${hero.name}`}
          width={400}
          height={400}
          className="aspect-square w-full object-cover"
        />
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-2">
            <span>{hero.name}</span>
            <Badge variant="secondary" className="text-xs">
              {hero.role}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {hero.gamemodes.map((gamemode) => (
            <Badge key={gamemode} variant="outline" className="text-xs">
              {gamemode}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </Link>
  )
}