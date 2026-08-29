import { getHeroes } from "@/services/heroes-service";
import { HeroCard } from "@/components/hero-card";

export default async function Home() {
  const heroes = await getHeroes();
  
  return (
    <main className="min-h-screen p-6 sm:p-8 lg:p-10">
      <h1 className="font-black text-4xl mb-1 border-2 p-2 text-center">
        Heróis
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {heroes.map((hero) => (
          <HeroCard
            key={hero.key}
            hero={hero}/>
        ))}
      </div>
    </main>
  )
}
