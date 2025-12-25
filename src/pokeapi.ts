export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() { };

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const response = await fetch(pageURL ?? `${PokeAPI.baseURL}/location-area`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    return await response.json();
  }

  async fetchLocation(locationName?: string): Promise<Location> {
    const response = await fetch(locationName ?? `${PokeAPI.baseURL}/location`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}\n Res: ${response}`);
    }
    return await response.json();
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
