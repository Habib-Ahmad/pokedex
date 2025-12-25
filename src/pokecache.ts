export type CacheEntry<T> = {
  createdAt: number;
  val: T;
}

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;

  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }

  add<T>(key: string, value: T) {
    this.#cache.set(key, { createdAt: Date.now(), val: value })
  }

  get<T>(key: string) {
    return this.#cache.get(key);
  }

  print() {
    this.#cache.forEach((entry, key) => { console.log(key, entry) });
  }

  #reap() {
    const cutoff = Date.now() - this.#interval;
    this.#cache.forEach((entry, key) => {
      if (entry.createdAt < cutoff) {
        this.#cache.delete(key);
      }
    })
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => {
      this.#reap();
    }, this.#interval)
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}

