import { describe, expect, test, it, beforeEach, vi, afterEach } from "vitest";
import { Cache } from "./pokecache";


// describe("Cache Test", () => {
//   beforeEach(() => {
//     vi.useFakeTimers();
//   })

//   afterEach(() => {
//     vi.useRealTimers();
//   })

//   it("should delete expired items", () => {
//     const interval = 100;
//     const cache = new Cache(interval);
//     const key = "test-key";
//     const value = "test-value";

//     cache.add(key, value);

//     vi.advanceTimersByTime(interval + 100);

//     expect(cache.get(key)).toBeUndefined();

//     cache.stopReapLoop();
//   });

//   it("should save and retrieve items", () => {
//     const interval = 200;
//     const cache = new Cache(interval);

//     cache.add("test-key", "test-value");

//     vi.advanceTimersByTime(interval / 2);

//     expect(cache.get("test-key")?.val).toBe("test-value");

//     cache.stopReapLoop();
//   })
// });

describe("Cache Test", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test.concurrent.each([
    { interval: 100, wait: 200, shouldExist: false },
    { interval: 200, wait: 100, shouldExist: true },
  ])("when interval is $interval and we wait $wait, existence is $shouldExist", ({ interval, wait, shouldExist }) => {
    const cache = new Cache(interval);
    cache.add("key", "value");

    vi.advanceTimersByTime(wait);

    const entry = cache.get("key");
    if (shouldExist) {
      expect(entry?.val).toBe("value")
    } else {
      expect(entry).toBeUndefined();
    }

    cache.stopReapLoop();
  })
})