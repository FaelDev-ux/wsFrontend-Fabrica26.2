import axios from "axios";
import type { Hero, HeroDetails } from "@/types/hero";

const API_URL = "https://overfast-api.tekrop.fr";

export async function getHeroes(): Promise<Hero[]> {
   try {
    const response = await axios.get<Hero[]>(`${API_URL}/heroes?locale=pt-br`);
    return response.data;
    
  } catch (error) {
    console.error("Erro ao buscar os herois:", error);
    throw error;
  }
}

export async function getHeroByKey(heroKey: string): Promise<HeroDetails> {
  try {
    const response = await axios.get<HeroDetails>(
      `${API_URL}/heroes/${heroKey}?locale=pt-br`
    );
    return response.data;
  } catch (error) {
    console.error(`Erro ao buscar o heroi com a chave ${heroKey}:`, error);
    throw error;
  }
}