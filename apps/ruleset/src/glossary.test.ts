import { extractH3SectionsFromMarkdown } from "@repo/ui/components/article-navigation-utils";
import { describe, expect, it } from "vitest";
import johdantoRaw from "./content/johdanto.md?raw";
import maailmaRaw from "./content/maailma.md?raw";
import mekaniikatRaw from "./content/mekaniikat.md?raw";
import { GLOSSARY_CATEGORIES, getGlossaryTermId, glossary } from "./glossary";

const PAGE_MARKDOWN: Record<string, string> = {
  johdanto: johdantoRaw,
  maailma: maailmaRaw,
  mekaniikat: mekaniikatRaw,
};

function stripFrontmatter(md: string): string {
  const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  return match ? md.slice(match[0].length) : md;
}

describe("glossary data integrity", () => {
  it("contains unique terms and unique anchor IDs", () => {
    const terms = glossary.map((entry) => entry.term);
    const ids = glossary.map((entry) => getGlossaryTermId(entry.term));

    expect(new Set(terms).size).toBe(terms.length);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("assigns every entry to a valid category and populates every category", () => {
    const validCategories = new Set(GLOSSARY_CATEGORIES);

    for (const entry of glossary) {
      expect(validCategories.has(entry.category)).toBe(true);
    }

    for (const category of GLOSSARY_CATEGORIES) {
      expect(glossary.some((entry) => entry.category === category)).toBe(true);
    }
  });

  it("links every sectionPageId + sectionId to an actual H3 heading in ruleset markdown", () => {
    const headingIdsByPage = new Map<string, Set<string>>();

    for (const [pageId, raw] of Object.entries(PAGE_MARKDOWN)) {
      const body = stripFrontmatter(raw);
      const sections = extractH3SectionsFromMarkdown(body, pageId);
      headingIdsByPage.set(pageId, new Set(sections.map((section) => section.id)));
    }

    for (const entry of glossary) {
      if (!entry.sectionPageId && !entry.sectionId) continue;
      expect(entry.sectionPageId).toBeDefined();
      expect(entry.sectionId).toBeDefined();
      if (!entry.sectionPageId || !entry.sectionId) continue;

      const validIds = headingIdsByPage.get(entry.sectionPageId);
      expect(
        validIds,
        `Unknown ruleset page "${entry.sectionPageId}" for "${entry.term}"`,
      ).toBeDefined();
      expect(
        validIds?.has(entry.sectionId),
        `Missing heading anchor "${entry.sectionId}" on page "${entry.sectionPageId}" for "${entry.term}"`,
      ).toBe(true);
    }
  });

  it("includes updated mechanics and core world terms while excluding out-of-scope terms", () => {
    const termSet = new Set(glossary.map((entry) => entry.term));

    for (const expected of [
      "Moninkertaiset onnistumiset",
      "Liike",
      "Puolustus",
      "Hyökkäys",
      "Vaurionopat",
      "Väliaikatoiminnot",
      "Kello",
      "Keikkavalmistautuminen",
      "Arkkitehtuuri",
      "Tyranni",
      "Kynnys",
      "Nestemäinen avaruus",
      "Valosykli",
      "Suuri Sota",
      "Aamunkoi",
    ]) {
      expect(termSet.has(expected), `Expected term "${expected}"`).toBe(true);
    }

    for (const excluded of [
      "Vyöhyke",
      "Ankkuri",
      "Pelaajan Ankkuri",
      "Munkki",
      "Kapinan riveissä taisteleva",
      "Pyhimykset",
      "Sykli",
      "Sääntöartefakti",
    ]) {
      expect(termSet.has(excluded), `Excluded term "${excluded}" should not exist`).toBe(false);
    }
  });

  it("avoids em/en dashes and forbidden sun phrasing in definitions", () => {
    for (const entry of glossary) {
      expect(entry.definition).not.toMatch(/[—–]/);
      expect(entry.definition).not.toContain(" -- ");
      expect(entry.definition).not.toMatch(/\bauringonvalo|\baurinko\b/i);
    }
  });
});
