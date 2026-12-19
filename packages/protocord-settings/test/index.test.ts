import { describe, expect, it } from "vitest";

import { collapsible, settingsBoundary } from "../src/index.js";

describe("@protocord/settings package boundary", () => {
  it("allows a gallery inside a folded group without counting images as controls", () => {
    const gallery = { type: 12 as const, items: [{ media: { url: "https://example.org/map.png" } }] };
    const group = collapsible({
      label: "Maps",
      components: [gallery],
    });
    expect(group.items[0]?.components).toEqual([gallery]);
  });

  it("exports a consumer-owned settings foundation", () => {
    expect(settingsBoundary.name).toBe("@protocord/settings");
  });
});
