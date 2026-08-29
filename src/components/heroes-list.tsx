"use client";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationLink
} from "@/components/ui/pagination";
import { useState } from "react";
import { HeroCard } from "@/components/hero-card";
import type { Hero } from "@/types/hero";
import { Input } from "@/components/ui/input";

interface HeroesListProps {
  heroes: Hero[];
}

const HEROES_PER_PAGE = 8;

export function HeroesList({ heroes }: HeroesListProps) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const filteredHeroes = heroes.filter((hero) =>
    hero.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredHeroes.length / HEROES_PER_PAGE);
  const startIndex = (currentPage - 1) * HEROES_PER_PAGE;
  const paginatedHeroes = filteredHeroes.slice(
    startIndex,
    startIndex + HEROES_PER_PAGE
  );

  function goToPreviousPage() {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  }

  function goToNextPage() {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  }

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <section className="space-y-4">
      <Input
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setCurrentPage(1);
        }}
        placeholder="Pesquisar heróis..."
      />

      <p className="text-sm text-muted-foreground">
        Página {currentPage} de {totalPages}
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {paginatedHeroes.map((hero) => (
          <HeroCard
            key={hero.key}
            hero={hero}
          />
        ))}
      </div>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              text="Anterior"
              aria-disabled={currentPage === 1}
              className={
                currentPage === 1
                ? "pointer-events-none opacity-50"
                : undefined
              }
              onClick={(event) => {
                event.preventDefault();
                goToPreviousPage();
              }}
            />
          </PaginationItem>
          {pageNumbers.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                href="#"
                isActive={page === currentPage}
                onClick={(event) => {
                  event.preventDefault();
                  setCurrentPage(page);
                }}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              href="#"
              text="Próximo"
              aria-disabled={currentPage === totalPages}
              className={
                currentPage === totalPages
                ? "pointer-events-none opacity-50"
                : undefined
              }
              onClick={(event) => {
                event.preventDefault();
                goToNextPage();
              }}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </section>
  )
}