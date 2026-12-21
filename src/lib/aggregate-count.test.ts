import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { aggregateCount } from "./aggregate-count";

const adminAppsPage = readFileSync(
  new URL("../app/(admin)/admin/apps/page.tsx", import.meta.url),
  "utf8",
);

describe("aggregateCount", () => {
  it("reads the aggregated count instead of the embed array length", () => {
    expect(aggregateCount([{ count: 7 }])).toBe(7);
    expect(aggregateCount([{ count: 0 }])).toBe(0);
    expect(aggregateCount([])).toBe(0);
    expect(aggregateCount(undefined)).toBe(0);
    expect(aggregateCount(null)).toBe(0);
    expect(aggregateCount([{ count: "7" }])).toBe(0);
    expect(aggregateCount([{ count: Number.NaN }])).toBe(0);
  });

  it("is what the admin apps list renders for versions and installs", () => {
    expect(adminAppsPage).toContain("{aggregateCount(app.versions)} versions");
    expect(adminAppsPage).toContain("{aggregateCount(app.installs)} installs");
    expect(adminAppsPage).not.toMatch(/app\.(versions|installs)\)\s*\?\s*app\.\1\.length/);
    expect(adminAppsPage).toMatch(/import \{ aggregateCount \} from "@\/lib\/aggregate-count"/);
  });
});
