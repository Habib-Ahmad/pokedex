# Pokedex REPL

A specialized Read-Eval-Print Loop (REPL) for interacting with the [PokéAPI](https://pokeapi.co/). This application maintains an active session for exploring the Pokémon world, caching data, and managing a personal collection of caught Pokémon.

## Features

* **Interactive Session:** An ongoing loop that processes commands and maintains state until explicitly exited.
* **Dynamic Catching:** Success rates are calculated using an inverse scale based on base experience.
* **Internal Caching:** A custom TTL cache reduces redundant network requests to the API.
* **State Persistence:** Captured Pokémon are stored in memory for the duration of the session.

## Tech Stack

* **Language:** TypeScript (Node.js)
* **Testing:** Vitest
* **Data Source:** PokéAPI

## Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/pokedex
cd pokedex
```


2. Install dependencies:
```bash
npm install
```


3. Build the project:
```bash
npm run build
```


4. Start the REPL:
```bash
npm run start
```



## REPL Commands

The following commands are available once the session is active:

* `help`: Display the manual for the REPL.
* `map`: Show the next 20 location areas.
* `mapb`: Show the previous 20 location areas.
* `explore <area>`: View Pokémon in a specific area.
* `catch <name>`: Attempt a capture.
* `inspect <name>`: View data for a caught Pokémon.
* `pokedex`: List all Pokémon in your current session.
* `exit`: End the REPL session.

## Testing

Run unit tests for the cache and logic:

```bash
npm run test
```
