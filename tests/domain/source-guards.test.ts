// @vitest-environment node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("production source guards", () => {
  it("contains no hand-written webkit prefixes in Tailwind source", () => {
    const css = readFileSync(resolve("app/globals.css"), "utf8");
    expect(css).not.toContain("-webkit-");
  });

  it("documents the public claim boundary in the rendered shell", () => {
    const layout = readFileSync(resolve("app/layout.tsx"), "utf8");
    expect(layout).toContain("Not a CanadaHelps product");
    expect(layout).toContain("synthetic work sample");
  });
});
