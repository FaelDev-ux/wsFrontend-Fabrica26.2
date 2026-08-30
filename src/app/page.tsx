import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main>
      <section className="flex min-h-[calc(100vh-4rem)] items-center bg-gradient-to-b from-muted/50 to-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Badge variant="secondary">
            Bem-vindo ao OminiPedia
          </Badge>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Conheça todos os heróis de Overwatch
          </h1>

          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            Explore os personagens, descubra suas funções e informações detalhadas sobre cada um deles.
          </p>

          <Button asChild size="lg">
            <Link href="/heroes">Começar a explorar</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}