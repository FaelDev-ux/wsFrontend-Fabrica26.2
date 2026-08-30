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
    <main className="min-h-screen p-4 sm:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Button asChild variant="outline">
          <Link href="/heroes">Voltar para lista</Link>
        </Button>
        <Card className="grid overflow-hidden md:grid-cols-2">
            <Image
              src={hero.portrait}
              alt={`Foto de ${hero.name}`}
              width={600}
              height={600}
              className="aspect-square self-start w-full object-cover"
            />
          <div>
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <CardTitle className="text-3xl">
                  <h1>
                  {hero.name}
                  </h1>
                </CardTitle>
                <Badge variant="secondary">{hero.role}</Badge>
              </div>
              <CardDescription className="text-sm text-muted-foreground">
                {hero.description || "Descrição indisponível"}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <dl className="grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted-foreground">Base de operação</dt>
                  <dd className="font-medium">{hero.location}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Idade</dt>
                  <dd className="font-medium">{hero.age !== null ? hero.age : "Indisponível"}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Aniversário</dt>
                  <dd className="font-medium">{hero.birthday || "Indisponível"}</dd>
                </div>
              </dl>
            </CardContent>
          </div>
        </Card>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Habilidades</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {hero.abilities.map((ability) => (
              <Card key={ability.name}>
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
