import { commandExit } from "./command-exit.js";
import { commandHelp } from "./command-help.js";

export type CLICommand = {
  name: string,
  description: string,
  callback: (commands: Record<string, CLICommand>) => void;
}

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
