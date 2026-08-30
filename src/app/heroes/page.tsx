import { getHeroes } from "@/services/heroes-service";
import { HeroesList } from "@/components/heroes-list";

export default async function HeroesPage() {
  const heroes = await getHeroes()
  return (
    <main className="min-h-screen p-6 sm:p-8 lg:p-10">
      <h1 className="font-black text-4xl mb-1 border-2 p-2 text-center">
        Heróis
      </h1>
      <HeroesList heroes={heroes} />
    </main>
  )
}
