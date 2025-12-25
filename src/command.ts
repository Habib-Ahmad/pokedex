import { commandExit } from "./command-exit.js";
import { commandHelp } from "./command-help.js";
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
    }
  }
}
