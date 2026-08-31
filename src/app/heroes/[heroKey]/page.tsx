import { getHeroByKey } from "@/services/heroes-service";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

interface HeroPageProps {
  params: Promise<{
    heroKey: string;
  }>;
}

export default async function HeroPage({ params }: HeroPageProps) {
  const { heroKey } = await params;
  const hero = await getHeroByKey(heroKey);

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <Button 
          asChild
          variant="ghost"
          className="rounded-full text-muted-foreground hover:bg-white/10 hover:text-primary"
        >
          <Link href="/heroes">Voltar para lista</Link>
        </Button>
        <Card className="gap-0 overflow-hidden border-white/10 bg-card/80 py-0 shadow-2xl shadow-black/30 backdrop-blur-sm">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative h-95 overflow-hidden bg-slate-900 sm:h-120 lg:h-150 lg:self-start">
              <Image
                src={hero.portrait}
                alt={`Foto de ${hero.name}`}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <CardHeader className="p-0">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-primary">
                      Arquivo do herói
                    </p>

                    <CardTitle className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
                      <h1>{hero.name}</h1>
                    </CardTitle>
                  </div>

                  <Badge
                    variant="secondary"
                    className="rounded-full px-4 py-1 uppercase"
                  >
                    {hero.role === "tank"  ? "Tanque" : hero.role === "damage" ? "Dano": "Suporte"}
                  </Badge>
                </div>

                <CardDescription className="mt-6 text-base leading-7 text-muted-foreground">
                  {hero.description || "Descrição indisponível"}
                </CardDescription>
              </CardHeader>

              <CardContent className="mt-8 p-0">
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <dt className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Base de operação</dt>
                    <dd className="mt-2 font-semibold text-foreground">{hero.location}</dd>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <dt className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Idade</dt>
                    <dd className="mt-2 font-semibold text-foreground">{hero.age !== null ? hero.age : "Indisponível"}</dd>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
                    <dt className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Aniversário</dt>
                    <dd className="mt-2 font-semibold text-foreground">{hero.birthday || "Indisponível"}</dd>
                  </div>
                </dl>
              </CardContent>
            </div>
          </div>
        </Card>

        <section className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Equipamento e combate
            </p>

            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight">
              Habilidades
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {hero.abilities.map((ability) => (
              <Card key={ability.name}
                className="gap-0 border-white/10 bg-white/5 transition duration-300 hover:translate-y-1 hover:border-primary/40 hover:bg-white/10"
              >
                <video 
                  controls
                  playsInline
                  preload="metadata"
                  poster={ability.video.thumbnail}
                  className="aspect-video w-full bg-black object-cover"
                >
                  <source src={ability.video.link.mp4} type="video/mp4" />
                  <source src={ability.video.link.webm} type="video/webm" />
                </video>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Image
                    src={ability.icon}
                    alt={`Ícone da habilidade ${ability.name}`}
                    width={64}
                    height={64}
                    className="size-16 shrink-0 rounded-lg bg-zinc-900 p-2 object-contain"
                  />

                  <CardTitle>{ability.name}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {ability.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
