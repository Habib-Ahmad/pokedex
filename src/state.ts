import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
	interface: Interface,
	commands: Record<string, CLICommand>,
	PokeAPI: PokeAPI;
	pokedex: Record<string, Pokemon>;
	nextLocationsURL?: string;
	prevLocationsURL?: string;
};

export type CLICommand = {
	name: string,
	description: string,
	callback: (state: State, ...args: string[]) => Promise<void>,
}

export function initState(): State {
	const rl = createInterface({
		input: process.stdin,
		output: process.stdout,
		prompt: "pokedex > "
	})

	console.log("Welcome to the Pokedex!");
	rl.prompt();

	const commands = getCommands();
	const api = new PokeAPI();
	const pokedex = {};

	return {
		interface: rl,
		commands,
		PokeAPI: api,
		pokedex
	}
}