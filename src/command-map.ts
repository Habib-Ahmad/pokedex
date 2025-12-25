import { State } from "./state";

export async function commandMap(state: State) {
  const res = await state.PokeAPI.fetchLocations(state.nextLocationsURL);
  state.nextLocationsURL = res.next;
  state.prevLocationsURL = res.previous;
  res.results.forEach((item) => {
    console.log(item.name);
  });
};

export async function commandMapB(state: State) {
  const res = await state.PokeAPI.fetchLocations(state.prevLocationsURL);
  state.nextLocationsURL = res.next;
  state.prevLocationsURL = res.previous;
  res.results.forEach((item) => {
    console.log(item.name);
  });
}