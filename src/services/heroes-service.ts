import axios from "axios";
import type { Hero } from "@/types/hero";

const URL_HEROES = "https://overfast-api.tekrop.fr/heroes?locale=pt-br";

export async function getHeroes(): Promise<Hero[]> {
   try {
    const response = await axios.get<Hero[]>(URL_HEROES);
    return response.data;
    
  } catch (error) {
    console.error("Erro ao buscar os herois:", error);
    throw error;
  }
}