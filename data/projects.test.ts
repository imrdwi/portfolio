// The case studies are data (data/projects.ts) plus prose (content/work/<slug>.mdx). A project without its file 404s
// and a file without its project is never shown, so these check the two stay paired.
import fs from "node:fs";
import path from "node:path";
import { expect, test } from "vitest";
import { getAllCaseStudies } from "@/lib/case-studies";
import { projects } from "./projects";

const contentFiles = fs.readdirSync(path.join(process.cwd(), "content", "work")).filter((file) => file.endsWith(".mdx"));

test("every project slug is unique, so no case study hides another", () => {
  const slugs = projects.map((project) => project.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
});

test("every project has a case study file and every case study file has a project", () => {
  expect(projects.map((project) => `${project.slug}.mdx`).sort()).toEqual([...contentFiles].sort());
  expect(getAllCaseStudies()).toHaveLength(projects.length);
});
