"use client";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationLink
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { useState } from "react";
import { HeroCard } from "@/components/hero-card";
import type { Hero } from "@/types/hero";
import { Input } from "@/components/ui/input";

interface HeroesListProps {
  heroes: Hero[];
}

const HEROES_PER_PAGE = 10;

export function HeroesList({ heroes }: HeroesListProps) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRole, setSelectedRole] =useState("all");
  const filteredHeroes = heroes.filter((hero) => {
    const matchesSearch = hero.name.toLowerCase().includes(search.toLowerCase());
    const matchesRole = selectedRole === "all" || hero.role === selectedRole;
    return matchesSearch && matchesRole;
  }
  );

  const totalPages = Math.max(1, Math.ceil(filteredHeroes.length / HEROES_PER_PAGE));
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
        <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-[1fr_220px]">
          <Input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Pesquisar heróis..."
            className="h-12 rounded-full border-white/15 bg-white/5 px-5 text-base text-foreground shadow-lg shadow-black/10 backdrop-blur-sm placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/30"
          />

          <Select
            value={selectedRole}
            onValueChange={(value) => {
              setSelectedRole(value);
              setCurrentPage(1);
            }}
          >
           <SelectTrigger className="h-12! w-full rounded-full border-white/15">
              <SelectValue placeholder="Filtrar por função"/>
           </SelectTrigger>

           <SelectContent>
              <SelectItem value="all"> Todas as funções</SelectItem>
              <SelectItem value="tank">Tanque</SelectItem>
              <SelectItem value="damage">Dano</SelectItem>
              <SelectItem value="support">Suporte</SelectItem>
           </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <p>{filteredHeroes.length} heróis encontrados</p>

          <p>
            Página <span className="font-bold text-primary">{currentPage}</span> de{" "}
            {totalPages}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {paginatedHeroes.map((hero) => (
            <HeroCard
              key={hero.key}
              hero={hero}
            />
          ))}
        </div>
      <Pagination className="pt-4">
        <PaginationContent className="flex-wrap rounded-2xl border border-white/10 bg-white/5 p-2 shadow-lg shadow-black/10 backdrop-blur-sm">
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
                className= {
                  page === currentPage
                  ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-transparent text-foreground hover:bg-white/10 hover:text-primary"
                }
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