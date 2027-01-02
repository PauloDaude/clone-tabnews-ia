import { expect, test, vi } from "vitest";

const unused = 1;

test("canário: mock", () => {
  const mock = vi.fn(() => 1);
  expect(mock()).toBe(1);
});

test("canário: expect nunca executado", () => {
  [].forEach((value) => {
    expect(value).toBe(1);
  });
});
