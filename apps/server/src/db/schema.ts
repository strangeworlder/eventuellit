import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").unique().notNull(),
  username: text("username").notNull(),
  avatarUrl: text("avatar_url"),
  role: text("role").default("player").notNull(), // player or gm
  anchorId: text("anchor_id").unique(),
  rebellionLevel: integer("rebellion_level").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const magicLinkTokens = pgTable("magic_link_tokens", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  token: uuid("token").unique().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  usedAt: timestamp("used_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const episodes = pgTable("episodes", {
  id: serial("id").primaryKey(),
  slug: text("slug").unique().notNull(),
  title: text("title").notNull(),
  order: integer("order").default(99).notNull(),
  status: text("status").default("planned").notNull(), // active, completed, planned
  description: text("description"),
  content: text("content"), // Main body (markdown)
  location: text("location"),
  locationLink: text("location_link"),
  image: text("image"),
  imageAlt: text("image_alt"),
  theme: text("theme"),
  players: text("players"),
  sessionDates: text("session_dates"),
  mediaId: integer("media_id").references(() => media.id),
  mechanicalAdditions: text("mechanical_additions"), // Markdown content
  summary: text("summary"),
  tyrannyRolls: jsonb("tyranny_rolls").$type<string[]>().default([]).notNull(), // d12 results (1–12 or A–Ö), episode-level
  gmId: integer("gm_id")
    .references(() => users.id)
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  key: text("key").unique().notNull(), // R2 object key, e.g. "episodes/jakso-1.png"
  filename: text("filename").notNull(), // original upload filename
  alt: text("alt").default("").notNull(), // alt text
  mimeType: text("mime_type").notNull(), // "image/png", "image/jpeg", etc.
  sizeBytes: integer("size_bytes").notNull(),
  width: integer("width"),
  height: integer("height"),
  context: text("context").default("general").notNull(), // "episodes", "ruleset", "world", "general"
  uploadedBy: integer("uploaded_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const episodeSkills = pgTable("episode_skills", {
  id: serial("id").primaryKey(),
  episodeId: integer("episode_id")
    .references(() => episodes.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const characters = pgTable("characters", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  archetype: text("archetype").notNull().default("soldier"),
  sex: text("sex"), // male, female, non-binary, none
  motivation: text("motivation"),
  notes: text("notes"),
  nicknames: jsonb("nicknames").default([]).notNull(), // string[]
  keho: integer("keho").default(8).notNull(),
  currentKeho: integer("current_keho").default(8).notNull(),
  mieli: integer("mieli").default(8).notNull(),
  currentMieli: integer("current_mieli").default(8).notNull(),
  tera: integer("tera").default(8).notNull(),
  currentTera: integer("current_tera").default(8).notNull(),
  sisuDice: jsonb("sisu_dice").default([]).notNull(), // Array<{ id: string, faces: number }>
  removedSisuIds: jsonb("removed_sisu_ids").default([]).notNull(), // string[]
  harmit: jsonb("harmit").default([]).notNull(),
  skills: jsonb("skills").default([]).notNull(),
  inventory: jsonb("inventory").default([]).notNull(),
  // Packed base-3 encoding for dice tiers [n4, n6, n8, n10, n12] (0-2 each). Max value 242.
  fysiikka: integer("fysiikka").default(0).notNull(),
  nopeus: integer("nopeus").default(0).notNull(),
  ymmarrys: integer("ymmarrys").default(0).notNull(),
  persoona: integer("persoona").default(0).notNull(),
  nakemys: integer("nakemys").default(0).notNull(),
  napparyys: integer("napparyys").default(0).notNull(),
  episodeId: integer("episode_id").references(() => episodes.id),
  anchorId: text("anchor_id"),
  monkAdvancementsAllowed: integer("monk_advancements_allowed").default(0).notNull(),
  monkAdvancementsUsed: integer("monk_advancements_used").default(0).notNull(),
  tattoos: jsonb("tattoos").default([]).notNull(), // Array<{ slot: number, title: string, description?: string }>
  removedFromPlayAt: timestamp("removed_from_play_at"),
  removalEpilogue: text("removal_epilogue"),
  removalEpisodeId: integer("removal_episode_id").references(() => episodes.id, {
    onDelete: "set null",
  }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const characterEpisodes = pgTable(
  "character_episodes",
  {
    id: serial("id").primaryKey(),
    characterId: integer("character_id")
      .references(() => characters.id, { onDelete: "cascade" })
      .notNull(),
    episodeId: integer("episode_id")
      .references(() => episodes.id, { onDelete: "cascade" })
      .notNull(),
    refreshedAt: timestamp("refreshed_at"),
    advancedAt: timestamp("advanced_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    charEpisodeUniq: uniqueIndex("character_episodes_char_episode_uniq").on(
      t.characterId,
      t.episodeId,
    ),
  }),
);

export const characterArcSnapshots = pgTable("character_arc_snapshots", {
  id: serial("id").primaryKey(),
  characterId: integer("character_id")
    .references(() => characters.id, { onDelete: "cascade" })
    .notNull(),
  episodeId: integer("episode_id").references(() => episodes.id, { onDelete: "cascade" }),
  capturedAt: timestamp("captured_at").defaultNow().notNull(),
  reason: text("reason").default("advancement").notNull(),
  sheetJson: jsonb("sheet_json").notNull(),
});

export const characterPrivateNotes = pgTable(
  "character_private_notes",
  {
    id: serial("id").primaryKey(),
    characterId: integer("character_id")
      .references(() => characters.id, { onDelete: "cascade" })
      .notNull(),
    episodeId: integer("episode_id").references(() => episodes.id, {
      onDelete: "set null",
    }),
    title: text("title"),
    content: text("content").notNull(),
    isPinned: boolean("is_pinned").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    charPinnedIdx: index("character_private_notes_char_pinned_idx").on(t.characterId, t.isPinned),
  }),
);

export const sessions = pgTable(
  "sessions",
  {
    id: serial("id").primaryKey(),
    episodeId: integer("episode_id")
      .references(() => episodes.id, { onDelete: "cascade" })
      .notNull(),
    sessionNumber: integer("session_number").notNull(),
    date: timestamp("date"),
    status: text("status").default("planned").notNull(), // planned | next | played
    label: text("label"),
    gmRecap: text("gm_recap"),
    recapPublished: boolean("recap_published").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    episodeStatusIdx: index("sessions_episode_status_idx").on(t.episodeId, t.status),
  }),
);

export const sessionPlayerRecaps = pgTable(
  "session_player_recaps",
  {
    id: serial("id").primaryKey(),
    sessionId: integer("session_id")
      .references(() => sessions.id, { onDelete: "cascade" })
      .notNull(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    journal: text("journal"),
    highlight: text("highlight"),
    surprise: text("surprise"),
    mvp: text("mvp"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    sessionUserUniq: uniqueIndex("session_player_recaps_session_user_uniq").on(
      t.sessionId,
      t.userId,
    ),
  }),
);

export const episodeReadingItems = pgTable("episode_reading_items", {
  id: serial("id").primaryKey(),
  episodeId: integer("episode_id")
    .references(() => episodes.id, { onDelete: "cascade" })
    .notNull(),
  sessionId: integer("session_id").references(() => sessions.id, { onDelete: "cascade" }),
  contentType: text("content_type").notNull(), // 'world' | 'ruleset' | 'custom' | 'task'
  contentRef: text("content_ref"), // e.g. 'ekklesia', 'mekaniikat'
  title: text("title").notNull(),
  description: text("description"),
  url: text("url"), // relative link, e.g. '/world/ekklesia'
  orderIndex: integer("order_index").default(0).notNull(),
  autoSuggested: boolean("auto_suggested").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const episodePlayers = pgTable(
  "episode_players",
  {
    id: serial("id").primaryKey(),
    episodeId: integer("episode_id")
      .references(() => episodes.id, { onDelete: "cascade" })
      .notNull(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    episodeUserUniq: uniqueIndex("episode_players_episode_user_uniq").on(t.episodeId, t.userId),
  }),
);

export const playerReadingProgress = pgTable(
  "player_reading_progress",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    readingItemId: integer("reading_item_id")
      .references(() => episodeReadingItems.id, { onDelete: "cascade" })
      .notNull(),
    completedAt: timestamp("completed_at").defaultNow().notNull(),
  },
  (t) => ({
    userItemUniq: uniqueIndex("player_reading_progress_user_item_uniq").on(
      t.userId,
      t.readingItemId,
    ),
  }),
);

export const playerNotifications = pgTable(
  "player_notifications",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    type: text("type").notNull(), // e.g. "update_names"
    referenceId: text("reference_id"), // e.g. character ID — text for flexibility
    message: text("message"),
    dismissedAt: timestamp("dismissed_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({
    userDismissedIdx: index("player_notifications_user_dismissed_idx").on(t.userId, t.dismissedAt),
  }),
);

export const episodeInvites = pgTable("episode_invites", {
  id: serial("id").primaryKey(),
  episodeId: integer("episode_id")
    .references(() => episodes.id, { onDelete: "cascade" })
    .notNull(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  status: text("status").default("pending").notNull(), // pending | accepted | declined
  invitedBy: integer("invited_by")
    .references(() => users.id)
    .notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  respondedAt: timestamp("responded_at"),
});

// ─── Mission Voting ────────────────────────────────────────────────────────────

/** A single voting round, created by the GM. Not tied to an episode — the vote decides what the next episode will be. */
export const votingRounds = pgTable("voting_rounds", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(), // e.g. "Valitse seuraava operaatio"
  status: text("status").default("open").notNull(), // open | closed
  deadline: timestamp("deadline"), // optional GM-set deadline
  createdBy: integer("created_by")
    .references(() => users.id)
    .notNull(),
  closedAt: timestamp("closed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** Individual mission option within a voting round, created by the GM. */
export const missionOptions = pgTable("mission_options", {
  id: serial("id").primaryKey(),
  roundId: integer("round_id")
    .references(() => votingRounds.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  description: text("description"),
  image: text("image"), // optional R2 image URL
  urgency: text("urgency").default("normaali").notNull(), // kriittinen | normaali | joustava
  orderIndex: integer("order_index").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/**
 * One row per player per round. Stores both primary (3 pts) and secondary (1 pt) choices.
 * Upserting this row changes the player's vote.
 */
export const missionVotes = pgTable(
  "mission_votes",
  {
    id: serial("id").primaryKey(),
    roundId: integer("round_id")
      .references(() => votingRounds.id, { onDelete: "cascade" })
      .notNull(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    primaryOptionId: integer("primary_option_id")
      .references(() => missionOptions.id, { onDelete: "cascade" })
      .notNull(),
    secondaryOptionId: integer("secondary_option_id").references(() => missionOptions.id, {
      onDelete: "cascade",
    }),
    votedAt: timestamp("voted_at").defaultNow().notNull(),
  },
  (t) => ({
    roundUserUniq: uniqueIndex("mission_votes_round_user_uniq").on(t.roundId, t.userId),
  }),
);

/** Flat comment on a specific mission option. Commenter chooses anonymous or named. */
export const missionComments = pgTable("mission_comments", {
  id: serial("id").primaryKey(),
  optionId: integer("option_id")
    .references(() => missionOptions.id, { onDelete: "cascade" })
    .notNull(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  content: text("content").notNull(),
  anonymous: boolean("anonymous").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Monk Powers System ───────────────────────────────────────────────────────

export const monkPowers = pgTable("monk_powers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  tier: integer("tier").notNull(), // 1 - 8
  description: text("description"),
  properties: jsonb("properties").default({}).notNull(), // arbitrary key-values / tuples
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const characterMonkPowers = pgTable(
  "character_monk_powers",
  {
    id: serial("id").primaryKey(),
    characterId: integer("character_id")
      .references(() => characters.id, { onDelete: "cascade" })
      .notNull(),
    powerId: integer("power_id")
      .references(() => monkPowers.id, { onDelete: "cascade" })
      .notNull(),
    acquiredAt: timestamp("acquired_at").defaultNow().notNull(),
  },
  (t) => ({
    charPowerUniq: uniqueIndex("character_monk_powers_char_power_uniq").on(
      t.characterId,
      t.powerId,
    ),
  }),
);

// ─── Base Ship (Aamunkoi) & Downtime System ──────────────────────────────────

export const shipConfig = pgTable("ship_config", {
  id: serial("id").primaryKey(),
  name: text("name").default("Aamunkoi").notNull(),
  callsign: text("callsign").default("RUNKO-150M // EGA-16").notNull(),
  theme: text("theme").default("base").notNull(),
  statusBanner: text("status_banner")
    .default("Asemien välisessä varjossa, häivejärjestelmät valmiustilassa")
    .notNull(),
  hullNotes: text("hull_notes"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const shipRooms = pgTable("ship_rooms", {
  id: serial("id").primaryKey(),
  key: text("key").unique().notNull(),
  deckNumber: integer("deck_number").notNull(),
  kind: text("kind").notNull(), // facility | cabin | sealed
  svgZoneId: text("svg_zone_id").notNull(),
  name: text("name").notNull(),
  subtitle: text("subtitle"),
  description: text("description").notNull(),
  statusLabel: text("status_label").default("Toiminnassa").notNull(),
  statusTone: text("status_tone").default("normal").notNull(), // normal | warning | critical | locked
  isLocked: boolean("is_locked").default(false).notNull(),
  claimedByCharacterId: integer("claimed_by_character_id")
    .unique()
    .references(() => characters.id, { onDelete: "set null" }),
  cabinCustomTitle: text("cabin_custom_title"),
  cabinDecoration: text("cabin_decoration"),
  gmRoomNotes: text("gm_room_notes"),
  orderIndex: integer("order_index").default(0).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const cabinPossessions = pgTable("cabin_possessions", {
  id: serial("id").primaryKey(),
  characterId: integer("character_id")
    .references(() => characters.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  description: text("description").default("").notNull(),
  gmMechanicalNotes: text("gm_mechanical_notes"),
  orderIndex: integer("order_index").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const shipClocks = pgTable("ship_clocks", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(), // tutkimus | projekti
  scope: text("scope").notNull(), // ship | character
  characterId: integer("character_id").references(() => characters.id, {
    onDelete: "cascade",
  }),
  roomKey: text("room_key"),
  title: text("title").notNull(),
  description: text("description").default("").notNull(),
  segmentsTotal: integer("segments_total"), // 4 | 6 | 8 | 10 | 12 | null
  segmentsFilled: integer("segments_filled").default(0).notNull(),
  status: text("status").default("active").notNull(), // active | completed | archived
  completionNotes: text("completion_notes"),
  createdByUserId: integer("created_by_user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const shipDowntimeTurns = pgTable(
  "ship_downtime_turns",
  {
    id: serial("id").primaryKey(),
    characterId: integer("character_id")
      .references(() => characters.id, { onDelete: "cascade" })
      .notNull(),
    sourceCompletedEpisodeId: integer("source_completed_episode_id")
      .references(() => episodes.id, { onDelete: "cascade" })
      .notNull(),
    lockedEpisodeId: integer("locked_episode_id").references(() => episodes.id, {
      onDelete: "set null",
    }),
    status: text("status").default("draft").notNull(), // draft | resolved
    draftAllocationJson: jsonb("draft_allocation_json").default({}).notNull(),
    resolutionJson: jsonb("resolution_json"),
    resolvedAt: timestamp("resolved_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    charSourceEpUniq: uniqueIndex("ship_downtime_turns_char_source_ep_uniq").on(
      t.characterId,
      t.sourceCompletedEpisodeId,
    ),
  }),
);

// ─── Pyhimykset (Saints Rumor Archive) ────────────────────────────────────────

export const saints = pgTable("saints", {
  id: serial("id").primaryKey(),
  rollCode: text("roll_code").unique().notNull(), // 1–12 or A–Ö
  name: text("name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const saintNotes = pgTable(
  "saint_notes",
  {
    id: serial("id").primaryKey(),
    saintRollCode: text("saint_roll_code")
      .references(() => saints.rollCode, { onDelete: "cascade" })
      .notNull(),
    userId: integer("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    characterId: integer("character_id").references(() => characters.id, {
      onDelete: "set null",
    }),
    authorSignature: text("author_signature").notNull(),
    episodeId: integer("episode_id").references(() => episodes.id, {
      onDelete: "set null",
    }),
    title: text("title"),
    content: text("content").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => ({
    rollCreatedIdx: index("saint_notes_roll_created_idx").on(t.saintRollCode, t.createdAt),
  }),
);
