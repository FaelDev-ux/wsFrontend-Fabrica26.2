"use client";

import { useState } from "react";
import { HeroCard } from "@/components/hero-card";
import type { Hero } from "@/types/hero";
import { Input } from "@/components/ui/input";

interface HeroesListProps {
  heroes: Hero[];
}

export function HeroesList({ heroes }: HeroesListProps) {
  const [search, setSearch] = useState("");
  const filteredHeroes = heroes.filter((hero) =>
    hero.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <section className="space-y-4">
      <Input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Pesquisar heróis..."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredHeroes.map((hero) => (
          <HeroCard
            key={hero.key}
            hero={hero}
          />
        ))}
      </div>
    </section>
  )
}