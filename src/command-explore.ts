import { State } from "./state";

export async function commandExplore(state: State, ...args: string[]) {
  const area = args[0];
  console.log(`Exploring ${area}...`);

  const res = await state.PokeAPI.fetchLocation(state.nextLocationsURL || area);

  res.forEach((item) => {
    console.log(item.pokemon.name);
  })
}
