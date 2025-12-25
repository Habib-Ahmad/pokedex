import { commandCatch } from "./command-catch.js";
import { commandExit } from "./command-exit.js";
import { commandExplore } from "./command-explore.js";
import { commandHelp } from "./command-help.js";
import { commandInspect } from "./command-inspect.js";
import { commandMap, commandMapB } from "./command-map.js";
import { commandPokedex } from "./command-pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit
    },
    help: {
      name: "help",
      description: "Describes the pokedex REPL",
      callback: commandHelp
    },
    map: {
      name: "map",
      description: "Display locations",
      callback: commandMap
    },
    mapb: {
      name: "mapb",
      description: "Fetch the previous set of locations",
      callback: commandMapB
    },
    explore: {
      name: "explore",
      description: "Find pokemons in an area",
      callback: commandExplore
    },
    catch: {
      name: "catch",
      description: "Catch a pokemon",
      callback: commandCatch
    },
    inspect: {
      name: "inspect",
      description: "Inspect a pokemon",
      callback: commandInspect
    },
    pokedex: {
      name: "pokedex",
      description: "List all caught pokemon",
      callback: commandPokedex
    },
  }
}
