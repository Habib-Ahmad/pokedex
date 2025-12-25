import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor() {
    this.#cache = new Cache(60000);
  };

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;

    const cached = this.#cache.get(url);
    if (cached) {
      return cached.val;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    this.#cache.add<ShallowLocations>(url, result);
    return result;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cached = this.#cache.get(url);
    if (cached) {
      return cached.val;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    this.#cache.add<Location>(url, result.pokemon_encounters);
    return result.pokemon_encounters;
  }

  async fetchPokemon(name: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${name}`;
    const cached = this.#cache.get(url);
    if (cached) {
      return cached.val;
    }

    const response = await fetch(url);
    const result = await response.json();
    this.#cache.add<Pokemon>(url, result);
    return result;
  }
}

export type ShallowLocations = {
  count: number,
  next: string,
  previous: string
  results: {
    name: string;
    location: string
  }[]
};

export type Location = {
  pokemon: {
    name: string;
    url: string;
  };
}[];

export type Pokemon = {
  name: string;
  base_experience: number;
  weight: number;
  height: number;
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    }
  }[];
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    }
  }[];
}
