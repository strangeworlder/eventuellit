import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
  type OnModuleInit,
} from "@nestjs/common";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import type { AuthUser } from "../auth/current-user.decorator";
import { DATABASE_CONNECTION } from "../db/db.module";
import type * as schema from "../db/schema";
import { characters, episodes, saintNotes, saints, sessions } from "../db/schema";
import { TYRANNY_ROLL_REGEX } from "../episodes/dto/tyranny-roll.validation";
import type { CreateSaintNoteDto } from "./dto/create-saint-note.dto";
import type { UpdateSaintDto } from "./dto/update-saint.dto";
import type { UpdateSaintNoteDto } from "./dto/update-saint-note.dto";

export const UNKNOWN_SAINT_LABEL = "[TUNTEMATON]";

export const CANONICAL_ROLL_CODES = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
] as const;

const CANONICAL_ROLL_SET = new Set<string>(CANONICAL_ROLL_CODES);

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
  createdAt: Date | string;
  updatedAt: Date | string;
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

export interface SaintSigningOptionsResponse {
  characters: Array<{
    id: number;
    name: string;
    archetype: string;
    removedFromPlayAt: Date | string | null;
  }>;
  episodes: Array<{
    id: number;
    slug: string;
    title: string;
    order: number;
  }>;
}

function normalizeAndValidateRollCode(raw: string): string {
  const normalized = raw.trim().toUpperCase();
  if (!TYRANNY_ROLL_REGEX.test(normalized)) {
    throw new BadRequestException("Virheellinen pyhimystunniste.");
  }
  return normalized;
}

function isCanonicalRollCode(rollCode: string): boolean {
  return CANONICAL_ROLL_SET.has(rollCode);
}

function compareRollCodes(a: string, b: string): number {
  const aCanonical = isCanonicalRollCode(a);
  const bCanonical = isCanonicalRollCode(b);
  if (aCanonical && bCanonical) {
    return Number(a) - Number(b);
  }
  if (aCanonical) return -1;
  if (bCanonical) return 1;
  return a.localeCompare(b, "fi");
}

@Injectable()
export class SaintsService implements OnModuleInit {
  constructor(@Inject(DATABASE_CONNECTION) private readonly db: NodePgDatabase<typeof schema>) {}

  async onModuleInit() {
    if (typeof this.db.execute !== "function") return;

    await this.db.execute(sql`
      CREATE TABLE IF NOT EXISTS saints (
        id SERIAL PRIMARY KEY,
        roll_code TEXT NOT NULL UNIQUE,
        name TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await this.db.execute(sql`
      CREATE TABLE IF NOT EXISTS saint_notes (
        id SERIAL PRIMARY KEY,
        saint_roll_code TEXT NOT NULL REFERENCES saints(roll_code) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        character_id INTEGER REFERENCES characters(id) ON DELETE SET NULL,
        author_signature TEXT NOT NULL,
        episode_id INTEGER REFERENCES episodes(id) ON DELETE SET NULL,
        title TEXT,
        content TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await this.db.execute(sql`
      CREATE INDEX IF NOT EXISTS saint_notes_roll_created_idx
        ON saint_notes (saint_roll_code, created_at)
    `);

    await this.db.execute(sql`
      INSERT INTO saints (roll_code, name) VALUES
        ('1', NULL),
        ('2', 'Harmonia'),
        ('3', 'Similis'),
        ('4', 'Quies'),
        ('5', 'Kustodi'),
        ('6', NULL),
        ('7', 'Lamenta'),
        ('8', 'Aksios'),
        ('9', 'Kronos'),
        ('10', NULL),
        ('11', 'Logos'),
        ('12', 'Testi')
      ON CONFLICT (roll_code) DO NOTHING
    `);
  }

  private async loadEpisodeAppearances(): Promise<{
    appearancesByRoll: Map<string, SaintAppearance[]>;
    publishedEpisodeIds: Set<number>;
  }> {
    const [allEpisodes, allSessions] = await Promise.all([
      this.db
        .select({
          id: episodes.id,
          slug: episodes.slug,
          title: episodes.title,
          order: episodes.order,
          tyrannyRolls: episodes.tyrannyRolls,
        })
        .from(episodes)
        .orderBy(asc(episodes.order), asc(episodes.id)),
      this.db
        .select({
          episodeId: sessions.episodeId,
          sessionNumber: sessions.sessionNumber,
          recapPublished: sessions.recapPublished,
        })
        .from(sessions)
        .orderBy(asc(sessions.episodeId), asc(sessions.sessionNumber)),
    ]);

    const firstRecapPublishedByEpisode = new Map<number, boolean>();
    for (const session of allSessions) {
      if (!firstRecapPublishedByEpisode.has(session.episodeId)) {
        firstRecapPublishedByEpisode.set(session.episodeId, session.recapPublished === true);
      }
    }

    const publishedEpisodeIds = new Set<number>();
    const appearancesByRoll = new Map<string, SaintAppearance[]>();

    for (const episode of allEpisodes) {
      const isPublished = firstRecapPublishedByEpisode.get(episode.id) === true;
      if (isPublished) {
        publishedEpisodeIds.add(episode.id);
      }

      const rawRolls = Array.isArray(episode.tyrannyRolls) ? episode.tyrannyRolls : [];
      const uniqueRolls = new Set<string>();
      for (const rawRoll of rawRolls) {
        if (typeof rawRoll !== "string") continue;
        const normalized = rawRoll.trim().toUpperCase();
        if (TYRANNY_ROLL_REGEX.test(normalized)) {
          uniqueRolls.add(normalized);
        }
      }

      for (const rollCode of uniqueRolls) {
        const list = appearancesByRoll.get(rollCode) ?? [];
        list.push({
          episodeId: episode.id,
          slug: episode.slug,
          title: episode.title,
          order: episode.order,
          isPublished,
        });
        appearancesByRoll.set(rollCode, list);
      }
    }

    return { appearancesByRoll, publishedEpisodeIds };
  }

  private buildSaintSummary(
    rollCode: string,
    storedName: string | null,
    allAppearances: SaintAppearance[],
    noteCount: number | null,
    isGm: boolean,
  ): SaintSummary {
    const publishedAppearances = allAppearances.filter((a) => a.isPublished);
    const isRevealed = publishedAppearances.length > 0;
    const trimmedName = storedName?.trim() || null;
    const displayName = isRevealed && trimmedName ? trimmedName : UNKNOWN_SAINT_LABEL;

    const summary: SaintSummary = {
      rollCode,
      isCanonical: isCanonicalRollCode(rollCode),
      displayName,
      isRevealed,
      appearances: isGm ? allAppearances : publishedAppearances,
      noteCount,
    };

    if (isGm) {
      summary.gmName = trimmedName;
    }

    return summary;
  }

  async findAll(user?: AuthUser): Promise<SaintsListResponse> {
    const isLoggedIn = Boolean(user);
    const isGm = user?.role === "gm";

    const [saintRows, { appearancesByRoll }] = await Promise.all([
      this.db.select().from(saints),
      this.loadEpisodeAppearances(),
    ]);

    const saintByRoll = new Map(saintRows.map((row) => [row.rollCode.trim().toUpperCase(), row]));

    let noteCountByRoll: Map<string, number> | null = null;
    if (isLoggedIn) {
      const noteRows = await this.db
        .select({
          saintRollCode: saintNotes.saintRollCode,
        })
        .from(saintNotes);

      noteCountByRoll = new Map<string, number>();
      for (const row of noteRows) {
        const code = row.saintRollCode.trim().toUpperCase();
        noteCountByRoll.set(code, (noteCountByRoll.get(code) ?? 0) + 1);
      }
    }

    const rollCodes = new Set<string>(CANONICAL_ROLL_CODES);

    for (const [rollCode, appearances] of appearancesByRoll.entries()) {
      if (isGm || appearances.some((a) => a.isPublished)) {
        rollCodes.add(rollCode);
      }
    }

    if (isGm) {
      for (const row of saintRows) {
        const normalized = row.rollCode.trim().toUpperCase();
        if (TYRANNY_ROLL_REGEX.test(normalized)) {
          rollCodes.add(normalized);
        }
      }
    }

    const orderedCodes = [...rollCodes].sort(compareRollCodes);

    const summaries = orderedCodes.map((rollCode) => {
      const row = saintByRoll.get(rollCode);
      const allAppearances = appearancesByRoll.get(rollCode) ?? [];
      const count = noteCountByRoll ? (noteCountByRoll.get(rollCode) ?? 0) : null;
      return this.buildSaintSummary(rollCode, row?.name ?? null, allAppearances, count, isGm);
    });

    return {
      notesVisible: isLoggedIn,
      saints: summaries,
    };
  }

  async findOne(rawRollCode: string, user?: AuthUser): Promise<SaintDetailResponse> {
    const rollCode = normalizeAndValidateRollCode(rawRollCode);
    const isLoggedIn = Boolean(user);
    const isGm = user?.role === "gm";

    const [saintRows, { appearancesByRoll }] = await Promise.all([
      this.db.select().from(saints).where(eq(saints.rollCode, rollCode)),
      this.loadEpisodeAppearances(),
    ]);

    const saintRow = saintRows[0];
    const allAppearances = appearancesByRoll.get(rollCode) ?? [];
    const publishedAppearances = allAppearances.filter((a) => a.isPublished);

    if (!isCanonicalRollCode(rollCode) && !isGm && publishedAppearances.length === 0) {
      throw new NotFoundException("Pyhimystä ei löytynyt.");
    }

    if (!isLoggedIn || !user) {
      return {
        notesVisible: false,
        saint: this.buildSaintSummary(
          rollCode,
          saintRow?.name ?? null,
          allAppearances,
          null,
          false,
        ),
        notes: [],
      };
    }

    const noteRows = await this.db
      .select({
        id: saintNotes.id,
        saintRollCode: saintNotes.saintRollCode,
        userId: saintNotes.userId,
        characterId: saintNotes.characterId,
        authorSignature: saintNotes.authorSignature,
        episodeId: saintNotes.episodeId,
        title: saintNotes.title,
        content: saintNotes.content,
        createdAt: saintNotes.createdAt,
        updatedAt: saintNotes.updatedAt,
        characterName: characters.name,
        characterRemovedFromPlayAt: characters.removedFromPlayAt,
        episodeSlug: episodes.slug,
        episodeTitle: episodes.title,
      })
      .from(saintNotes)
      .leftJoin(characters, eq(saintNotes.characterId, characters.id))
      .leftJoin(episodes, eq(saintNotes.episodeId, episodes.id))
      .where(eq(saintNotes.saintRollCode, rollCode))
      .orderBy(desc(saintNotes.createdAt), desc(saintNotes.id));

    const formattedNotes: SaintNoteItem[] = noteRows.map((row) => ({
      id: row.id,
      saintRollCode: row.saintRollCode,
      userId: row.userId,
      characterId: row.characterId,
      authorSignature: row.characterName ?? row.authorSignature,
      characterRemovedFromPlay: Boolean(row.characterRemovedFromPlayAt),
      isCustomSignature: row.characterId === null && !row.characterName,
      episodeId: row.episodeId,
      episodeSlug: row.episodeSlug ?? null,
      episodeTitle: row.episodeTitle ?? null,
      title: row.title,
      content: row.content,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      canEdit: row.userId === user.id,
      canDelete: row.userId === user.id || isGm,
    }));

    return {
      notesVisible: true,
      saint: this.buildSaintSummary(
        rollCode,
        saintRow?.name ?? null,
        allAppearances,
        formattedNotes.length,
        isGm,
      ),
      notes: formattedNotes,
    };
  }

  async getSigningOptions(user: AuthUser): Promise<SaintSigningOptionsResponse> {
    const isGm = user.role === "gm";

    const [userCharacters, allEpisodes, { publishedEpisodeIds }] = await Promise.all([
      this.db
        .select({
          id: characters.id,
          name: characters.name,
          archetype: characters.archetype,
          removedFromPlayAt: characters.removedFromPlayAt,
          createdAt: characters.createdAt,
        })
        .from(characters)
        .where(eq(characters.userId, user.id))
        .orderBy(desc(characters.createdAt)),
      this.db
        .select({
          id: episodes.id,
          slug: episodes.slug,
          title: episodes.title,
          order: episodes.order,
          status: episodes.status,
        })
        .from(episodes)
        .orderBy(asc(episodes.order), asc(episodes.id)),
      this.loadEpisodeAppearances(),
    ]);

    const sortedCharacters = [...userCharacters]
      .sort((a, b) => {
        const aArchived = a.removedFromPlayAt ? 1 : 0;
        const bArchived = b.removedFromPlayAt ? 1 : 0;
        if (aArchived !== bArchived) return aArchived - bArchived;
        return a.name.localeCompare(b.name, "fi");
      })
      .map(({ id, name, archetype, removedFromPlayAt }) => ({
        id,
        name,
        archetype,
        removedFromPlayAt,
      }));

    const selectableEpisodes = allEpisodes
      .filter((ep) => isGm || ep.status !== "planned" || publishedEpisodeIds.has(ep.id))
      .map(({ id, slug, title, order }) => ({ id, slug, title, order }));

    return {
      characters: sortedCharacters,
      episodes: selectableEpisodes,
    };
  }

  async updateSaint(
    rawRollCode: string,
    dto: UpdateSaintDto,
    user: AuthUser,
  ): Promise<SaintSummary> {
    const rollCode = normalizeAndValidateRollCode(rawRollCode);
    const trimmedName = dto.name === undefined ? undefined : dto.name?.trim() || null;

    const existing = await this.db.select().from(saints).where(eq(saints.rollCode, rollCode));

    if (existing.length === 0) {
      await this.db.insert(saints).values({
        rollCode,
        name: trimmedName ?? null,
      });
    } else if (trimmedName !== undefined) {
      await this.db
        .update(saints)
        .set({ name: trimmedName, updatedAt: new Date() })
        .where(eq(saints.rollCode, rollCode));
    }

    const detail = await this.findOne(rollCode, user);
    return detail.saint;
  }

  private async ensureSaintExists(rollCode: string): Promise<void> {
    const existing = await this.db
      .select({ rollCode: saints.rollCode })
      .from(saints)
      .where(eq(saints.rollCode, rollCode));

    if (existing.length === 0) {
      await this.db.insert(saints).values({ rollCode, name: null }).onConflictDoNothing();
    }
  }

  private async resolveSignature(
    user: AuthUser,
    characterId: number | null | undefined,
    customSignature: string | null | undefined,
  ): Promise<{
    characterId: number | null;
    authorSignature: string;
    characterRemovedFromPlay: boolean;
  }> {
    const isGm = user.role === "gm";

    if (characterId !== null && characterId !== undefined) {
      const charRows = await this.db
        .select({
          id: characters.id,
          userId: characters.userId,
          name: characters.name,
          removedFromPlayAt: characters.removedFromPlayAt,
        })
        .from(characters)
        .where(eq(characters.id, characterId));

      const character = charRows[0];
      if (!character) {
        throw new NotFoundException("Valittua hahmoa ei löytynyt.");
      }
      if (character.userId !== user.id) {
        throw new ForbiddenException("Voit allekirjoittaa vain omalla hahmollasi.");
      }

      return {
        characterId: character.id,
        authorSignature: character.name,
        characterRemovedFromPlay: Boolean(character.removedFromPlayAt),
      };
    }

    if (!isGm) {
      throw new BadRequestException("Valitse hahmo allekirjoitukseksi.");
    }

    const trimmedCustom = customSignature?.trim() ?? "";
    if (!trimmedCustom) {
      throw new BadRequestException("Valitse hahmo tai anna allekirjoitus.");
    }

    return {
      characterId: null,
      authorSignature: trimmedCustom,
      characterRemovedFromPlay: false,
    };
  }

  private async resolveEpisodeMeta(
    episodeId: number | null | undefined,
  ): Promise<{ id: number; slug: string; title: string } | null> {
    if (episodeId === null || episodeId === undefined) return null;
    const rows = await this.db
      .select({
        id: episodes.id,
        slug: episodes.slug,
        title: episodes.title,
      })
      .from(episodes)
      .where(eq(episodes.id, episodeId));

    const episode = rows[0];
    if (!episode) {
      throw new BadRequestException("Valittua jaksoa ei löytynyt.");
    }
    return episode;
  }

  async createNote(
    rawRollCode: string,
    dto: CreateSaintNoteDto,
    user: AuthUser,
  ): Promise<SaintNoteItem> {
    const rollCode = normalizeAndValidateRollCode(rawRollCode);
    const isGm = user.role === "gm";

    if (!isCanonicalRollCode(rollCode) && !isGm) {
      const { appearancesByRoll } = await this.loadEpisodeAppearances();
      const published = (appearancesByRoll.get(rollCode) ?? []).some((a) => a.isPublished);
      if (!published) {
        throw new NotFoundException("Pyhimystä ei löytynyt.");
      }
    }

    const trimmedContent = dto.content.trim();
    if (!trimmedContent) {
      throw new BadRequestException("Muistiinpano ei voi olla tyhjä.");
    }

    const signature = await this.resolveSignature(user, dto.characterId, dto.customSignature);
    const episodeMeta = await this.resolveEpisodeMeta(dto.episodeId);
    const trimmedTitle = dto.title?.trim() ? dto.title.trim() : null;

    await this.ensureSaintExists(rollCode);

    const [created] = await this.db
      .insert(saintNotes)
      .values({
        saintRollCode: rollCode,
        userId: user.id,
        characterId: signature.characterId,
        authorSignature: signature.authorSignature,
        episodeId: episodeMeta?.id ?? null,
        title: trimmedTitle,
        content: trimmedContent,
      })
      .returning();

    return {
      id: created.id,
      saintRollCode: created.saintRollCode,
      userId: created.userId,
      characterId: created.characterId,
      authorSignature: created.authorSignature,
      characterRemovedFromPlay: signature.characterRemovedFromPlay,
      isCustomSignature: created.characterId === null,
      episodeId: episodeMeta?.id ?? null,
      episodeSlug: episodeMeta?.slug ?? null,
      episodeTitle: episodeMeta?.title ?? null,
      title: created.title,
      content: created.content,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
      canEdit: true,
      canDelete: true,
    };
  }

  async updateNote(
    rawRollCode: string,
    noteId: number,
    dto: UpdateSaintNoteDto,
    user: AuthUser,
  ): Promise<SaintNoteItem> {
    const rollCode = normalizeAndValidateRollCode(rawRollCode);

    const existingRows = await this.db
      .select()
      .from(saintNotes)
      .where(and(eq(saintNotes.id, noteId), eq(saintNotes.saintRollCode, rollCode)));

    const existing = existingRows[0];
    if (!existing) {
      throw new NotFoundException("Muistiinpanoa ei löytynyt.");
    }

    if (existing.userId !== user.id) {
      throw new ForbiddenException("Voit muokata vain omia muistiinpanojasi.");
    }

    const updates: Partial<typeof saintNotes.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (dto.content !== undefined) {
      const trimmedContent = dto.content.trim();
      if (!trimmedContent) {
        throw new BadRequestException("Muistiinpano ei voi olla tyhjä.");
      }
      updates.content = trimmedContent;
    }

    if (dto.title !== undefined) {
      updates.title = dto.title?.trim() ? dto.title.trim() : null;
    }

    let characterRemovedFromPlay = false;
    if (dto.characterId !== undefined || dto.customSignature !== undefined) {
      const nextCharId = dto.characterId !== undefined ? dto.characterId : existing.characterId;
      const nextCustom =
        dto.customSignature !== undefined
          ? dto.customSignature
          : existing.characterId === null
            ? existing.authorSignature
            : null;
      const resolved = await this.resolveSignature(user, nextCharId, nextCustom);
      updates.characterId = resolved.characterId;
      updates.authorSignature = resolved.authorSignature;
      characterRemovedFromPlay = resolved.characterRemovedFromPlay;
    } else if (existing.characterId !== null) {
      const charRows = await this.db
        .select({
          name: characters.name,
          removedFromPlayAt: characters.removedFromPlayAt,
        })
        .from(characters)
        .where(eq(characters.id, existing.characterId));
      if (charRows[0]) {
        characterRemovedFromPlay = Boolean(charRows[0].removedFromPlayAt);
      }
    }

    const nextEpisodeId = dto.episodeId !== undefined ? dto.episodeId : existing.episodeId;
    const episodeMeta = await this.resolveEpisodeMeta(nextEpisodeId);
    if (dto.episodeId !== undefined) {
      updates.episodeId = episodeMeta?.id ?? null;
    }

    const [updated] = await this.db
      .update(saintNotes)
      .set(updates)
      .where(and(eq(saintNotes.id, noteId), eq(saintNotes.saintRollCode, rollCode)))
      .returning();

    return {
      id: updated.id,
      saintRollCode: updated.saintRollCode,
      userId: updated.userId,
      characterId: updated.characterId,
      authorSignature: updated.authorSignature,
      characterRemovedFromPlay,
      isCustomSignature: updated.characterId === null,
      episodeId: episodeMeta?.id ?? null,
      episodeSlug: episodeMeta?.slug ?? null,
      episodeTitle: episodeMeta?.title ?? null,
      title: updated.title,
      content: updated.content,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
      canEdit: true,
      canDelete: true,
    };
  }

  async deleteNote(
    rawRollCode: string,
    noteId: number,
    user: AuthUser,
  ): Promise<{ deleted: true }> {
    const rollCode = normalizeAndValidateRollCode(rawRollCode);

    const existingRows = await this.db
      .select({ id: saintNotes.id, userId: saintNotes.userId })
      .from(saintNotes)
      .where(and(eq(saintNotes.id, noteId), eq(saintNotes.saintRollCode, rollCode)));

    const existing = existingRows[0];
    if (!existing) {
      throw new NotFoundException("Muistiinpanoa ei löytynyt.");
    }

    if (existing.userId !== user.id && user.role !== "gm") {
      throw new ForbiddenException("Voit poistaa vain omia muistiinpanojasi.");
    }

    await this.db
      .delete(saintNotes)
      .where(and(eq(saintNotes.id, noteId), eq(saintNotes.saintRollCode, rollCode)));

    return { deleted: true };
  }
}
