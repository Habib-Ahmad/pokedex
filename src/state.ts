import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";

export type State = {
	interface: Interface,
	commands: Record<string, CLICommand>,
};

export type CLICommand = {
	name: string,
	description: string,
	callback: (state: State) => void,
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

	return {
		interface: rl,
		commands,
	}
}