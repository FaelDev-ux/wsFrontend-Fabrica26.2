import { getHeroes } from "@/services/heroes-service";

export default async function Home() {
  const heroes = await getHeroes();
  
  return (
    <div>
      <h1>Heróis</h1>
      <ul>
        {heroes.map((hero) => (
          <li key={hero.key}>
            {hero.name}
          </li>
        ))}
      </ul>
    </div>
  )
}
