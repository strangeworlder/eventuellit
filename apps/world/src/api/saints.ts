import { apiFetch } from "@repo/auth/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface SaintAppearance {
  episodeId: number;
  slug: string;
  title: string;
  order: number;
  isPublished: boolean;
}

export interface SaintSummary {
  rollCode: string;
  isCanonical: boolean;
  displayName: string;
  isRevealed: boolean;
  appearances: SaintAppearance[];
  noteCount: number | null;
  gmName?: string | null;
}

export interface SaintNoteItem {
  id: number;
  saintRollCode: string;
  userId: number;
  characterId: number | null;
  authorSignature: string;
  characterRemovedFromPlay: boolean;
  isCustomSignature: boolean;
  episodeId: number | null;
  episodeSlug: string | null;
  episodeTitle: string | null;
  title: string | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  canEdit: boolean;
  canDelete: boolean;
}

export interface SaintsListResponse {
  notesVisible: boolean;
  saints: SaintSummary[];
}

export interface SaintDetailResponse {
  notesVisible: boolean;
  saint: SaintSummary;
  notes: SaintNoteItem[];
}

export interface SigningCharacterOption {
  id: number;
  name: string;
  archetype: string;
  removedFromPlayAt: string | null;
}

export interface SigningEpisodeOption {
  id: number;
  slug: string;
  title: string;
  order: number;
}

export interface SaintSigningOptionsResponse {
  characters: SigningCharacterOption[];
  episodes: SigningEpisodeOption[];
}

export interface CreateSaintNotePayload {
  characterId?: number | null;
  customSignature?: string | null;
  episodeId?: number | null;
  title?: string | null;
  content: string;
}

export interface UpdateSaintNotePayload {
  noteId: number;
  characterId?: number | null;
  customSignature?: string | null;
  episodeId?: number | null;
  title?: string | null;
  content?: string;
}

export const saintQueryKeys = {
  all: ["saints"] as const,
  list: (viewerKey: string) => ["saints", "list", viewerKey] as const,
  detail: (rollCode: string, viewerKey: string) =>
    ["saints", "detail", rollCode.trim().toUpperCase(), viewerKey] as const,
  signingOptions: (viewerKey: string) => ["saints", "signing-options", viewerKey] as const,
};

export function useSaints(viewerKey = "anon") {
  return useQuery<SaintsListResponse>({
    queryKey: saintQueryKeys.list(viewerKey),
    queryFn: () => apiFetch<SaintsListResponse>("/saints"),
  });
}

export function useSaint(rollCode: string | undefined, viewerKey = "anon") {
  const normalized = rollCode?.trim().toUpperCase() ?? "";
  return useQuery<SaintDetailResponse>({
    queryKey: saintQueryKeys.detail(normalized, viewerKey),
    queryFn: () => apiFetch<SaintDetailResponse>(`/saints/${encodeURIComponent(normalized)}`),
    enabled: Boolean(normalized),
    retry: false,
  });
}

export function useSaintSigningOptions(enabled: boolean, viewerKey = "anon") {
  return useQuery<SaintSigningOptionsResponse>({
    queryKey: saintQueryKeys.signingOptions(viewerKey),
    queryFn: () => apiFetch<SaintSigningOptionsResponse>("/saints/signing-options"),
    enabled,
  });
}

export function useUpdateSaint(rollCode: string) {
  const queryClient = useQueryClient();
  const normalized = rollCode.trim().toUpperCase();

  return useMutation({
    mutationFn: (name: string | null) =>
      apiFetch<SaintSummary>(`/saints/${encodeURIComponent(normalized)}`, {
        method: "PATCH",
        body: JSON.stringify({ name }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: saintQueryKeys.all });
    },
  });
}

export function useCreateSaintNote(rollCode: string) {
  const queryClient = useQueryClient();
  const normalized = rollCode.trim().toUpperCase();

  return useMutation({
    mutationFn: (payload: CreateSaintNotePayload) =>
      apiFetch<SaintNoteItem>(`/saints/${encodeURIComponent(normalized)}/notes`, {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: saintQueryKeys.all });
    },
  });
}

export function useUpdateSaintNote(rollCode: string) {
  const queryClient = useQueryClient();
  const normalized = rollCode.trim().toUpperCase();

  return useMutation({
    mutationFn: ({ noteId, ...payload }: UpdateSaintNotePayload) =>
      apiFetch<SaintNoteItem>(`/saints/${encodeURIComponent(normalized)}/notes/${noteId}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: saintQueryKeys.all });
    },
  });
}

export function useDeleteSaintNote(rollCode: string) {
  const queryClient = useQueryClient();
  const normalized = rollCode.trim().toUpperCase();

  return useMutation({
    mutationFn: (noteId: number) =>
      apiFetch<{ deleted: boolean }>(`/saints/${encodeURIComponent(normalized)}/notes/${noteId}`, {
        method: "DELETE",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: saintQueryKeys.all });
    },
  });
}
