import { getAnchorById } from "@repo/ui/data/anchors";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiBaseUrl } from "./base-url";
import type { MonkPower } from "./monk-powers";

const API_URL = `${apiBaseUrl}/characters`;

export const REBELLION_SKILL_SELECTION_NAME = "Kapinan riveissä taisteleva";
export const REBELLION_SKILL_ACQUIRED_NAME = "Kapinan riveissä taistellut";

export function isReservedRebellionSkillName(name: string): boolean {
  const normalized = name.trim().toLowerCase();
  return (
    normalized === REBELLION_SKILL_SELECTION_NAME.toLowerCase() ||
    normalized === REBELLION_SKILL_ACQUIRED_NAME.toLowerCase()
  );
}

export interface CreateCharacterDto {
  name: string;
  archetype: string;
  episodeId: number;
  sex?: string;
  motivation?: string;
  notes?: string;
  initialPrivateNote?: string;
  nicknames?: string[];
  keho: number;
  mieli: number;
  tera: number;
  sisuDice: Array<{ id: string; faces: number }>;
  skills: { name: string; isCustom?: boolean; locked?: boolean }[];
  fysiikka?: number;
  nopeus?: number;
  ymmarrys?: number;
  persoona?: number;
  nakemys?: number;
  napparyys?: number;
  anchorId?: string;
}

export interface CharacterEpisodeLink {
  id: number;
  title: string;
  status: string;
  refreshedAt?: string | null;
  advancedAt?: string | null;
}

export interface CharacterTattoo {
  slot: number;
  title: string;
  description?: string;
}

export interface CharacterListItem {
  id: number;
  userId: number;
  name: string;
  archetype: string;
  ownerName?: string;
  nicknames?: string[];
  harmit?: Array<{ text: string; healed: boolean }>;
  sisuDice?: Array<{ id: string; faces: number }>;
  removedSisuIds?: string[];
  skills?: Array<{ name: string; isCustom?: boolean; locked?: boolean } | string>;
  episodes?: CharacterEpisodeLink[];
  hasPlayedSessions?: boolean;
  anchorId?: string | null;
  rebellionLevel?: number;
  monkAdvancementsAllowed?: number;
  monkAdvancementsUsed?: number;
  monkPowers?: MonkPower[];
  tattoos?: CharacterTattoo[];
  removedFromPlayAt?: string | null;
  removalEpilogue?: string | null;
  removalEpisodeId?: number | null;
  removalEpisodeTitle?: string | null;
  [key: string]: unknown;
}

export function isCharacterRemovedFromPlay(
  char: Pick<CharacterListItem, "removedFromPlayAt" | "harmit">,
): boolean {
  const totalHarmit = Array.isArray(char.harmit) ? char.harmit.length : 0;
  return Boolean(char.removedFromPlayAt) || totalHarmit >= 5;
}

export function useClaimedAnchorIds() {
  return useQuery<string[]>({
    queryKey: ["anchors", "claimed"],
    queryFn: async () => {
      const token = localStorage.getItem("auth_token");
      const res = await fetch(`${apiBaseUrl}/characters/anchors/claimed`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch claimed anchors");
      return res.json();
    },
  });
}

export function useCharacters() {
  return useQuery<CharacterListItem[]>({
    queryKey: ["characters"],
    queryFn: async () => {
      const token = localStorage.getItem("auth_token");
      const res = await fetch(`${apiBaseUrl}/characters`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch characters");
      return res.json();
    },
  });
}

export function useCreateCharacter() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newCharacter: CreateCharacterDto) => {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify(newCharacter),
      });

      if (!response.ok) {
        throw new Error("Failed to create character");
      }

      return response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch if we had a query list
      queryClient.invalidateQueries({ queryKey: ["characters"] });
    },
  });
}

export function useLinkCharacterEpisode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ characterId, episodeId }: { characterId: number; episodeId: number }) => {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`${API_URL}/${characterId}/link-episode`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify({ episodeId }),
      });

      if (!response.ok) {
        throw new Error("Failed to link character to episode");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["characters"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

export function useRefreshCharacterForEpisode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ characterId, episodeId }: { characterId: number; episodeId: number }) => {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`${API_URL}/${characterId}/refresh`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify({ episodeId }),
      });

      if (!response.ok) {
        throw new Error("Failed to refresh character");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["characters"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

export function useAdvanceCharacterForEpisode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      characterId,
      episodeId,
      attribute,
      reward,
      newSkills,
      powerId,
    }: {
      characterId: number;
      episodeId: number;
      attribute: "fysiikka" | "nopeus" | "ymmarrys" | "persoona" | "nakemys" | "napparyys";
      reward: "skills_plus_n6" | "skill_plus_n8" | "munkki";
      newSkills?: string[];
      powerId?: number;
    }) => {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`${API_URL}/${characterId}/advance`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify({ episodeId, attribute, reward, newSkills, powerId }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.message || "Failed to advance character");
      }

      return response.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["characters"] });
      queryClient.invalidateQueries({ queryKey: ["character", variables.characterId] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
    },
  });
}

export function useAdvanceMonk() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ characterId, powerId }: { characterId: number; powerId: number }) => {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`${API_URL}/${characterId}/advance-monk`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify({ powerId }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.message || "Failed to advance character as monk");
      }

      return response.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["characters"] });
      queryClient.invalidateQueries({ queryKey: ["character", variables.characterId] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

/** Resolve anchor card IDs in exported character Markdown into full Finnish anchor descriptions. */
export function enrichCharacterMarkdownAnchors(markdown: string): string {
  return markdown.replace(
    /^- \*\*Pelaajan Ankkuri:\*\* `([^`]+)`$/gm,
    (fullMatch, anchorId: string) => {
      const anchor = getAnchorById(anchorId);
      if (!anchor) return fullMatch;
      return `- **Pelaajan Ankkuri:** **${anchor.name}** — ${anchor.description} *(Polariteetit: ${anchor.polarityA.title}: ${anchor.polarityA.description} / ${anchor.polarityB.title}: ${anchor.polarityB.description})*`;
    },
  );
}

/** Fetch all characters formatted as Markdown and trigger a browser file download. */
export async function downloadCharactersMarkdown(): Promise<void> {
  const token = localStorage.getItem("auth_token");
  const res = await fetch(`${API_URL}/export/markdown`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    credentials: "include",
  });
  if (!res.ok) {
    throw new Error("Failed to export characters markdown");
  }
  const { filename, markdown } = (await res.json()) as {
    filename: string;
    markdown: string;
  };
  const enriched = enrichCharacterMarkdownAnchors(markdown);
  const blob = new Blob([enriched], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename || "Hahmot.md";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
