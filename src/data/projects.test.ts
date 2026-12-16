import { describe, expect, it } from "vitest";
import { getAllProjects, getProject } from "./projects";

describe("concept projects", () => {
  it("has unique slugs and webp images", () => {
    const projects = getAllProjects();
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) expect(p.img).toMatch(/\.webp$/);
  });
  it("finds by slug and returns undefined for unknown", () => {
    expect(getProject("nova-analytics")?.title).toBe("Nova Analytics");
    expect(getProject("non-esiste")).toBeUndefined();
  });
  it("contains no placeholder links or invented metrics", () => {
    const text = JSON.stringify(getAllProjects());
    expect(text).not.toContain("example.com");
    expect(text).not.toMatch(/\d+%|99\.9|15k\+/);
  });
});
