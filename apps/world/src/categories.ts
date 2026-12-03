import type { IconName } from "@repo/ui/components/Icon";

export interface WorldCategory {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  /**
   * When true, the World Hub links to the category index page instead of jumping
   * straight to the first entry. Use for categories with a rich hub landing (e.g. faktiot).
   */
  useHubIndex?: boolean;
  /**
   * Optional custom caption shown on the World Hub card instead of the markdown article count.
   */
  countLabel?: string;
  /**
   * Optional label for the mobile dropdown selector in generic category layouts.
   */
  dropdownLabel?: string;
}

/**
 * Registry of all world content categories.
 * Each entry corresponds to a subdirectory under `src/content/` and a URL segment under `/world/`.
 *
 * Adding a new category:
 * 1. Create `src/content/<id>/` and add markdown files with frontmatter `category: <id>`.
 * 2. Add an entry here.
 * 3. Routing and discovery are automatic.
 */
export const worldCategories: WorldCategory[] = [
  {
    id: "kynnys",
    title: "Kynnys",
    description: "Avaruusasemaverkosto — 20 asemaa täynnä faktioita, kauppaa ja salaisuuksia.",
    icon: "arrow-right",
    dropdownLabel: "Valitse asema",
  },
  {
    id: "faktiot",
    title: "Faktiot",
    description: "Kynnyksen kolme suurvaltaa ja niiden alafaktiot — poliittinen atlas.",
    icon: "flame",
    useHubIndex: true,
  },
  {
    id: "hahmot",
    title: "Henkilöt",
    description: "Kynnyksen vaikuttajat, virkamiehet, toisinajattelijat ja alamaailman toimijat.",
    icon: "player-character",
    useHubIndex: true,
  },
  {
    id: "pyhimykset",
    title: "Pyhimykset",
    description: "Syklin entiteettien tunnetut nimet, esiintymisjaksot ja miehistön kuulopuheet.",
    icon: "sparkles",
    useHubIndex: true,
    countLabel: "Kuulopuhearkisto",
  },
  {
    id: "tekstit",
    title: "Tekstit",
    description: "Kynnyksellä kiertävät manifestit, teesit, asiakirjat ja kielletyt kirjoitukset.",
    icon: "file-text",
    useHubIndex: true,
    dropdownLabel: "Valitse teksti",
  },
];
