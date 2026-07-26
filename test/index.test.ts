import { describe, expect, it, vi } from "vitest";

import { negate } from "../src/index.js";

describe("negate", () => {
  it("inverts a predicate and forwards every argument", () => {
    const predicate = vi.fn<(value: number, limit: number) => boolean>(
      (value, limit) => value > limit,
    );
    const isNotGreater = negate(predicate);

    expect(isNotGreater(2, 3)).toBe(true);
    expect(isNotGreater(4, 3)).toBe(false);
    expect(predicate).toHaveBeenNthCalledWith(2, 4, 3);
  });
});
