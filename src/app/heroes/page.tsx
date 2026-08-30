import { getHeroes } from "@/services/heroes-service";
import { HeroesList } from "@/components/heroes-list";

export default async function HeroesPage() {
  const heroes = await getHeroes()
  return (
    <main className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-primary">
            Escolha seu herói
          </p>

          <h1 className="text-4xl font-black uppercase tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Heróis
          </h1>
        </div>

        <HeroesList heroes={heroes} />
      </section>
    </main>
  )
}
