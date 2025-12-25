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

  async fetchLocation(locationName?: string): Promise<Location> {
    const url = locationName ?? `${PokeAPI.baseURL}/location`;

    const cached = this.#cache.get(url);
    if (cached) {
      return cached.val;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    this.#cache.add<Location>(url, result);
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
  count: number,
  next: string,
  previous: string
  results: {
    name: string;
    url: string
  }[]
};
