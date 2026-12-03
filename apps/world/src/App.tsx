import { Badge } from "@repo/ui/components/Badge";
import { Breadcrumb } from "@repo/ui/components/Breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/components/Card";
import { EntityCard } from "@repo/ui/components/EntityCard";
import { FactionBadge } from "@repo/ui/components/FactionBadge";
import { Heading, HeadingLevelProvider } from "@repo/ui/components/Heading";
import { Hero } from "@repo/ui/components/Hero";
import { Icon } from "@repo/ui/components/Icon";
import { MarkdownRenderer } from "@repo/ui/components/Markdown";
import { MfeNotFoundRedirect } from "@repo/ui/components/MfeNotFoundRedirect";
import { NoticePanel } from "@repo/ui/components/NoticePanel";
import { Page, PageAside, PageBody } from "@repo/ui/components/Page";
import { Text } from "@repo/ui/components/Text";
import { TextSection } from "@repo/ui/components/TextSection";
import { TopNavDropdown, TopNavLink, TopNavList } from "@repo/ui/components/TopNav";
import { useArticleScrollProgress } from "@repo/ui/components/useArticleScrollProgress";
import { cn } from "@repo/ui/components/utils";
import { useEffect, useRef, useState } from "react";
import {
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { worldCategories } from "./categories";
import { SaintDetail, SaintsIndex, SaintsLayout } from "./components/SaintsSection";
import { type StationConnectionNode, StationConnections } from "./components/StationConnections";
import { stationConnections } from "./connections";
import { type factions, getFactionById, getHybridFactions } from "./factions";
import { detectSwipeDirection } from "./swipe";

const remoteOrigin = new URL(import.meta.url).origin;

function resolveRemoteAssetUrl(assetPath: string) {
  if (
    assetPath.startsWith("http://") ||
    assetPath.startsWith("https://") ||
    assetPath.startsWith("data:")
  ) {
    return assetPath;
  }
  const normalizedPath = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${remoteOrigin}${normalizedPath}`;
}

// ---------------------------------------------------------------------------
// Lightweight frontmatter parser
// ---------------------------------------------------------------------------
function parseFrontmatter(md: string) {
  const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const data: Record<string, unknown> = {};
  let content = md;

  if (match) {
    const frontmatter = match[1];
    content = md.slice(match[0].length);

    for (const line of frontmatter.split(/\r?\n/)) {
      const topLevelMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
      if (topLevelMatch) {
        const key = topLevelMatch[1];
        let value = topLevelMatch[2].trim();
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        if (!Number.isNaN(Number(value)) && value !== "") {
          data[key] = Number(value);
        } else {
          data[key] = value;
        }
      }
    }
  }
  return { data, content };
}

const modules = import.meta.glob("./content/**/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

export interface WorldEntry {
  id: string;
  title: string;
  order: number;
  content: string;
  description?: string;
  category: string;
  tension?: string;
  image?: string;
  // Faction entry fields
  parent?: string;
  color?: string;
  secondary_color?: string;
  secondary_parent?: string;
  // Station faction fields
  ruling_faction?: string[];
  disrupting_factions?: string[];
  // Character / NPC entry fields
  faction?: string;
  subfaction?: string;
  parent_label?: string;
  station?: string;
  station_name?: string;
  role?: string;
  status?: string;
  // Version / snapshot fields
  version_of?: string; // if set, this is a historical snapshot of that station id
  episode?: string; // episode slug (matches episodes app routing)
  episode_label?: string; // human-readable label, e.g. "Jakso 1 — Biodomin alkupalo"
  snapshot_note?: string; // short editorial context note shown in the banner
}

/** Parse a comma-separated string field into a trimmed string array. */
function parseListField(value: unknown): string[] | undefined {
  if (!value || value === "" || value === "null" || value === "-") return undefined;
  const items = String(value)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return items.length > 0 ? items : undefined;
}

const entries: WorldEntry[] = Object.entries(modules)
  .map(([path, rawMd]) => {
    const rawString = typeof rawMd === "string" ? rawMd : "";
    const { data, content } = parseFrontmatter(rawString);

    // "./content/kynnys/01-seula.md" -> category: "kynnys", id: "01-seula"
    // "./content/kynnys/03-verso.jakso-1.md" -> version snapshot, version_of: "03-verso"
    // "./content/faktiot/tuhkan-puolue/muotinvalajat.md" -> category: "faktiot", id: "muotinvalajat"
    // "./content/hahmot/pyrkyri.md" -> category: "hahmot", id: "pyrkyri"
    const parts = path.replace("./content/", "").split("/");
    const category = parts.length > 1 ? parts[0] : "uncategorized";
    const filename = (parts[parts.length - 1] ?? "unknown").replace(".md", "");

    return {
      id: filename.toLowerCase(),
      title: typeof data.title === "string" && data.title ? data.title : filename,
      order: typeof data.order === "number" ? data.order : 99,
      description: typeof data.description === "string" ? data.description : "",
      content,
      category: typeof data.category === "string" && data.category ? data.category : category,
      tension: typeof data.tension === "string" ? data.tension : "",
      image: typeof data.image === "string" ? data.image : "",
      parent: typeof data.parent === "string" && data.parent ? data.parent : undefined,
      color: typeof data.color === "string" && data.color ? data.color : undefined,
      secondary_color:
        typeof data.secondary_color === "string" && data.secondary_color
          ? data.secondary_color
          : undefined,
      secondary_parent:
        typeof data.secondary_parent === "string" && data.secondary_parent
          ? data.secondary_parent
          : undefined,
      ruling_faction: parseListField(data.ruling_faction),
      disrupting_factions: parseListField(data.disrupting_factions),
      // Character / NPC entry fields
      faction: typeof data.faction === "string" && data.faction ? data.faction : undefined,
      subfaction:
        typeof data.subfaction === "string" && data.subfaction ? data.subfaction : undefined,
      parent_label:
        typeof data.parent_label === "string" && data.parent_label ? data.parent_label : undefined,
      station: typeof data.station === "string" && data.station ? data.station : undefined,
      station_name:
        typeof data.station_name === "string" && data.station_name ? data.station_name : undefined,
      role: typeof data.role === "string" && data.role ? data.role : undefined,
      status: typeof data.status === "string" && data.status ? data.status : undefined,
      // Version snapshot fields
      version_of: data.version_of ? String(data.version_of) : undefined,
      episode: data.episode ? String(data.episode) : undefined,
      episode_label: data.episode_label ? String(data.episode_label) : undefined,
      snapshot_note: data.snapshot_note ? String(data.snapshot_note) : undefined,
    };
  })
  .sort((a, b) => a.order - b.order);

/** All canonical (non-version) entries for a given category id, in order. */
function entriesForCategory(categoryId: string): WorldEntry[] {
  return entries.filter((e) => e.category === categoryId && !e.version_of);
}

/** All historical version snapshots for a given station id, sorted by episode label. */
function versionsForStation(stationId: string): WorldEntry[] {
  return entries
    .filter((e) => e.version_of === stationId)
    .sort((a, b) => (a.episode_label ?? "").localeCompare(b.episode_label ?? "", "fi"));
}

/** Builds the StationConnectionNode array for a given station title. */
function buildConnectionNodes(stationTitle: string): StationConnectionNode[] {
  const connectionMap = stationConnections[stationTitle];
  if (!connectionMap) return [];
  return Object.entries(connectionMap).map(([nodeTitle, node]) => ({
    title: nodeTitle,
    direction: node.direction,
    type: node.type,
    shape: node.shape,
  }));
}

// ---------------------------------------------------------------------------
// World Hub — landing page at /world
// ---------------------------------------------------------------------------
function WorldHub({ basePath }: { basePath: string }) {
  const categoryEntryCount = (categoryId: string) =>
    entries.filter((e) => e.category === categoryId).length;

  const categoryFirstStation = (categoryId: string) => entriesForCategory(categoryId)[0]?.id ?? "";

  return (
    <Page>
      <HeadingLevelProvider>
        <Hero
          title="Maailma"
          description="Tutki kampanjan maailmaa — sijainteja, faktioita ja tarinoita."
        />
        <PageBody>
          <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-6">
            {worldCategories.map((category) => {
              const count = categoryEntryCount(category.id);
              const firstStation = categoryFirstStation(category.id);
              const href =
                category.useHubIndex || !firstStation
                  ? `${basePath}/${category.id}`
                  : `${basePath}/${category.id}/${firstStation}`;
              return (
                <Card
                  key={category.id}
                  variant="interactive"
                  onClick={() => {}}
                  className="cursor-pointer"
                  role="link"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      window.location.href = href;
                    }
                  }}
                >
                  <a
                    href={href}
                    className="block no-underline text-inherit"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-sm bg-[var(--theme-primary)] text-[var(--theme-primary-foreground)] flex items-center justify-center flex-shrink-0">
                          <Icon name={category.icon} size={20} />
                        </div>
                        <CardTitle>{category.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Text className="mb-3">{category.description}</Text>
                      <Text variant="caption" className="text-sm">
                        {category.countLabel ??
                          `${count} ${count === 1 ? "artikkeli" : "artikkelia"}`}
                      </Text>
                    </CardContent>
                  </a>
                </Card>
              );
            })}
          </div>
        </PageBody>
      </HeadingLevelProvider>
    </Page>
  );
}

// ---------------------------------------------------------------------------
// Station faction aside — shows ruling + disrupting factions for a station
// ---------------------------------------------------------------------------
function StationFactions({
  rulingFactions,
  disruptingFactions,
  basePath,
}: {
  rulingFactions?: string[];
  disruptingFactions?: string[];
  basePath: string;
}) {
  const ruling = (rulingFactions ?? [])
    .map((id) => getFactionById(id))
    .filter(Boolean) as (typeof factions)[number][];
  const disrupting = (disruptingFactions ?? [])
    .map((id) => getFactionById(id))
    .filter(Boolean) as (typeof factions)[number][];

  if (ruling.length === 0 && disrupting.length === 0) return null;

  return (
    <div className="px-4 tablet:pr-8 tablet:pl-0">
      <Heading className="mb-3">Faktiot</Heading>
      <div className="space-y-3">
        {ruling.length > 0 && (
          <div>
            <Text variant="label" className="mb-1.5 block">
              {ruling.length === 1 ? "Hallitseva faktio" : "Hallitsevat faktiot"}
            </Text>
            <div className="space-y-1.5">
              {ruling.map((f) => (
                <FactionBadge
                  key={f.id}
                  factionName={f.name}
                  color={f.color}
                  secondaryColor={f.secondaryColor}
                  iconName={f.icon}
                  href={`${basePath}/faktiot/${f.id}`}
                  variant="card"
                  className="w-full"
                />
              ))}
            </div>
          </div>
        )}
        {disrupting.length > 0 && (
          <div>
            <Text variant="label" className="mb-1.5 block">
              Häiritsevä faktio
            </Text>
            <div className="space-y-1.5">
              {disrupting.map((f) => (
                <FactionBadge
                  key={f.id}
                  factionName={f.name}
                  color={f.color}
                  secondaryColor={f.secondaryColor}
                  iconName={f.icon}
                  href={`${basePath}/faktiot/${f.id}`}
                  variant="card"
                  disrupting
                  className="w-full"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Station version history — sidebar card listing all historical snapshots
// ---------------------------------------------------------------------------
function StationVersionHistory({
  versions,
  currentEpisode,
  stationId,
  basePath,
  category,
}: {
  versions: WorldEntry[];
  currentEpisode: string | null;
  stationId: string;
  basePath: string;
  category: string;
}) {
  if (versions.length === 0) return null;

  const canonicalHref = `${basePath}/${category}/${stationId}`;

  return (
    <div className="px-4 tablet:pr-8 tablet:pl-0">
      <Heading className="mb-3">Versiohistoria</Heading>
      <div className="space-y-1">
        {/* Current version entry */}
        <a
          href={canonicalHref}
          className="flex items-center gap-2 py-1.5 px-2 rounded-sm no-underline group"
          style={{
            background: !currentEpisode ? "var(--theme-primary)/10" : "transparent",
          }}
        >
          <span
            className="w-2 h-2 rounded-full shrink-0 transition-colors"
            style={{
              background: !currentEpisode ? "var(--theme-primary)" : "var(--theme-border-medium)",
            }}
          />
          <Text
            variant="label"
            className="text-xs"
            style={{
              color: !currentEpisode ? "var(--theme-primary)" : "var(--theme-text-muted)",
            }}
          >
            Nykytila
          </Text>
        </a>

        {/* Historical version entries, oldest first */}
        {versions.map((v) => {
          const isActive = currentEpisode === v.episode;
          const href = `${canonicalHref}?versio=${v.episode}`;
          return (
            <a
              key={v.episode}
              href={href}
              className="flex items-start gap-2 py-1.5 px-2 rounded-sm no-underline group"
              style={{
                background: isActive ? "var(--theme-accent)/10" : "transparent",
              }}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0 mt-0.5 transition-colors"
                style={{
                  background: isActive ? "var(--theme-accent)" : "var(--theme-border-medium)",
                }}
              />
              <Text
                variant="label"
                className="text-xs leading-snug"
                style={{
                  color: isActive ? "var(--theme-accent)" : "var(--theme-text-muted)",
                }}
              >
                {v.episode_label ?? v.episode}
              </Text>
            </a>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Article content — a single entry rendered with progress tracking
// ---------------------------------------------------------------------------
function ArticleContent({
  entry,
  versionEntry,
  basePath,
}: {
  entry: WorldEntry;
  versionEntry?: WorldEntry;
  basePath: string;
}) {
  // The displayed entry is the version snapshot when viewing history, otherwise canonical
  const displayed = versionEntry ?? entry;

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const articleRef = useRef<HTMLDivElement>(null);

  const categoryEntries = entriesForCategory(entry.category);
  const currentIndex = categoryEntries.findIndex((e) => e.id === entry.id);
  const versions = versionsForStation(entry.id);

  // Swipe navigation between stations (mobile) — always navigates to canonical (no version param)
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let isTracking = false;

    const onTouchStart = (e: TouchEvent) => {
      // Only track single-touch gestures
      if (e.touches.length !== 1) {
        isTracking = false;
        return;
      }

      const touch = e.touches[0];
      if (!touch) return;

      // Ignore touches that originated on interactive elements
      const target = e.target as HTMLElement | null;
      if (target?.closest?.("a, button, input, textarea, select, [data-no-swipe]")) {
        isTracking = false;
        return;
      }

      startX = touch.clientX;
      startY = touch.clientY;
      startTime = Date.now();
      isTracking = true;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!isTracking) return;
      isTracking = false;

      const touch = e.changedTouches[0];
      if (!touch) return;

      const endX = touch.clientX;
      const endY = touch.clientY;
      const durationMs = Date.now() - startTime;

      const direction = detectSwipeDirection({
        startX,
        startY,
        endX,
        endY,
        durationMs,
      });

      if (direction === "left" && currentIndex < categoryEntries.length - 1) {
        const next = categoryEntries[currentIndex + 1];
        if (next) navigate(`${basePath}/${entry.category}/${next.id}`);
      } else if (direction === "right" && currentIndex > 0) {
        const prev = categoryEntries[currentIndex - 1];
        if (prev) navigate(`${basePath}/${entry.category}/${prev.id}`);
      }
    };

    const onTouchCancel = () => {
      isTracking = false;
    };

    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchend", onTouchEnd, { passive: true });
    document.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [currentIndex, categoryEntries, basePath, entry.category, navigate]);

  useArticleScrollProgress({
    articleRef,
    source: "world",
    route: pathname,
  });

  const connectionNodes = buildConnectionNodes(entry.title);
  // Faction data comes from the displayed entry (historical factions if viewing a snapshot)
  const hasFactionData = !!(
    displayed.ruling_faction?.length || displayed.disrupting_factions?.length
  );
  const hasVersions = versions.length > 0;
  const stationCharacters = entriesForCategory("hahmot").filter(
    (c) => c.station === entry.id || c.station === displayed.id,
  );
  const hasSidebar =
    connectionNodes.length > 0 || hasFactionData || hasVersions || stationCharacters.length > 0;

  const canonicalHref = `${basePath}/${entry.category}/${entry.id}`;

  return (
    <>
      <HeadingLevelProvider>
        <Hero
          title={entry.title}
          description={displayed.description}
          backgroundImageSrc={displayed.image ? resolveRemoteAssetUrl(displayed.image) : undefined}
        />
      </HeadingLevelProvider>

      <PageBody
        className={hasSidebar ? "grid grid-cols-1 desktop:grid-cols-[2fr_1fr] gap-8" : undefined}
      >
        <Breadcrumb
          className={hasSidebar ? "col-span-full mb-2" : "mb-2"}
          items={[
            { label: "Maailma", to: basePath || "/world" },
            {
              label: worldCategories.find((c) => c.id === entry.category)?.title ?? entry.category,
              to: `${basePath}/${entry.category}`,
            },
            { label: entry.title },
          ]}
        />

        {/* Historical version banner */}
        {versionEntry && (
          <NoticePanel
            className={hasSidebar ? "col-span-full" : undefined}
            variant="info"
            title={versionEntry.episode_label ?? `Versio: ${versionEntry.episode}`}
            actions={
              <a
                href={canonicalHref}
                className="text-sm font-medium text-[var(--theme-accent)] hover:underline no-underline"
              >
                → Palaa nykytilaan
              </a>
            }
          >
            <Text variant="body" className="text-sm">
              {versionEntry.snapshot_note
                ? versionEntry.snapshot_note
                : "Olet lukemassa tämän aseman historiallista kuvausta."}
            </Text>
          </NoticePanel>
        )}

        <div
          ref={articleRef}
          className={cn(
            "animate-in fade-in duration-500 space-y-6",
            !hasSidebar && "mx-auto max-w-3xl",
          )}
        >
          <HeadingLevelProvider>
            <MarkdownRenderer headingIdPrefix={`world-${entry.id}`}>
              {displayed.content}
            </MarkdownRenderer>
          </HeadingLevelProvider>
        </div>

        {hasSidebar && (
          <PageAside sticky>
            <HeadingLevelProvider>
              <HeadingLevelProvider>
                {connectionNodes.length > 0 && (
                  <StationConnections
                    connections={connectionNodes}
                    tension={displayed.tension}
                    currentStationOrder={entry.order}
                    currentStationTitle={entry.title}
                    stations={categoryEntries}
                    basePath={`${basePath}/${entry.category}`}
                  />
                )}
                {hasFactionData && (
                  <StationFactions
                    rulingFactions={displayed.ruling_faction}
                    disruptingFactions={displayed.disrupting_factions}
                    basePath={basePath}
                  />
                )}
                {stationCharacters.length > 0 && (
                  <div className="px-4 tablet:pr-8 tablet:pl-0">
                    <Heading className="mb-3">Merkittävät henkilöt</Heading>
                    <div className="space-y-2">
                      {stationCharacters.map((char) => {
                        const charDef = char.faction ? getFactionById(char.faction) : undefined;
                        const charColor =
                          (char.color as "primary" | "secondary" | "accent") ??
                          charDef?.color ??
                          "secondary";
                        return (
                          <EntityCard
                            key={char.id}
                            name={char.title}
                            subtitle={char.role || char.description}
                            color={charColor}
                            secondaryColor={charDef?.secondaryColor}
                            parentLabel={char.parent_label ?? charDef?.name}
                            href={`${basePath}/hahmot/${char.id}`}
                            variant="npc"
                          />
                        );
                      })}
                    </div>
                  </div>
                )}
                {hasVersions && (
                  <StationVersionHistory
                    versions={versions}
                    currentEpisode={versionEntry?.episode ?? null}
                    stationId={entry.id}
                    basePath={basePath}
                    category={entry.category}
                  />
                )}
              </HeadingLevelProvider>
            </HeadingLevelProvider>
          </PageAside>
        )}
      </PageBody>
    </>
  );
}

// ---------------------------------------------------------------------------
// Station detail route — reads :stationId param and optional ?versio= query param
// ---------------------------------------------------------------------------
function StationDetail({
  categoryEntries,
  basePath,
}: {
  categoryEntries: WorldEntry[];
  basePath: string;
}) {
  const { stationId } = useParams<{ stationId: string }>();
  const [searchParams] = useSearchParams();
  const entry = categoryEntries.find((e) => e.id === stationId);
  const categoryId = categoryEntries[0]?.category ?? "";

  if (!entry) {
    return <MfeNotFoundRedirect to={`${basePath}/${categoryId}`} />;
  }

  // Resolve optional historical version
  const versioParam = searchParams.get("versio");
  const versionEntry = versioParam
    ? versionsForStation(entry.id).find((v) => v.episode === versioParam)
    : undefined;

  return <ArticleContent entry={entry} versionEntry={versionEntry} basePath={basePath} />;
}

// ---------------------------------------------------------------------------
// Kynnys Index — card grid of all stations at /world/kynnys
// ---------------------------------------------------------------------------
function KynnysIndex({
  categoryEntries,
  categoryId,
  basePath,
}: {
  categoryEntries: WorldEntry[];
  categoryId: string;
  basePath: string;
}) {
  const category = worldCategories.find((c) => c.id === categoryId);
  const categoryBasePath = `${basePath}/${categoryId}`;

  return (
    <>
      <HeadingLevelProvider>
        <Hero title={category?.title ?? categoryId} description={category?.description} />
      </HeadingLevelProvider>
      <PageBody>
        <Breadcrumb
          className="mb-6"
          items={[
            { label: "Maailma", to: basePath || "/world" },
            { label: category?.title ?? categoryId },
          ]}
        />
        <HeadingLevelProvider>
          <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4">
            {categoryEntries.map((entry) => (
              <a
                key={entry.id}
                href={`${categoryBasePath}/${entry.id}`}
                className="no-underline text-inherit"
              >
                <Card variant="interactive" className="h-full cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle>{entry.title}</CardTitle>
                      <span className="text-xs font-mono shrink-0 mt-0.5">
                        {String(entry.order).padStart(2, "0")}
                      </span>
                    </div>
                  </CardHeader>
                  {(entry.description || entry.tension) && (
                    <CardContent>
                      {entry.description && <Text className="text-sm">{entry.description}</Text>}
                      {entry.tension && (
                        <Text
                          variant="caption"
                          className="mt-2 text-xs uppercase tracking-widest text-[var(--theme-primary)]"
                        >
                          {entry.tension}
                        </Text>
                      )}
                    </CardContent>
                  )}
                </Card>
              </a>
            ))}
          </div>
        </HeadingLevelProvider>
      </PageBody>
    </>
  );
}

// ---------------------------------------------------------------------------
// Kynnys Layout — wraps all /world/kynnys/* routes
// ---------------------------------------------------------------------------
function KynnysLayout({
  categoryEntries,
  categoryId,
  basePath,
}: {
  categoryEntries: WorldEntry[];
  categoryId: string;
  basePath: string;
}) {
  const { pathname } = useLocation();
  const lastSegment = pathname.split("/").filter(Boolean).pop() ?? "";
  const isIndexPage = lastSegment === categoryId;
  const currentEntry = isIndexPage
    ? null
    : (categoryEntries.find((e) => e.id === lastSegment) ?? categoryEntries[0]);

  const categoryBasePath = `${basePath}/${categoryId}`;
  const category = worldCategories.find((c) => c.id === categoryId);

  return (
    <Page>
      <div className="px-4 tablet:px-0 pt-4">
        {/* Desktop: tab bar with parent back-link */}
        <TopNavList className="hidden tablet:flex">
          <TopNavLink variant="parent" to={basePath || "/world"}>
            Maailma
          </TopNavLink>
          {categoryEntries.map((entry) => (
            <TopNavLink key={entry.id} to={`${categoryBasePath}/${entry.id}`}>
              {entry.title}
            </TopNavLink>
          ))}
        </TopNavList>

        {/* Mobile: dropdown selector */}
        <TopNavDropdown
          className="tablet:hidden"
          currentId={currentEntry?.id ?? ""}
          items={categoryEntries.map((entry) => ({
            id: entry.id,
            label: entry.title,
            to: `${categoryBasePath}/${entry.id}`,
          }))}
          label={category?.dropdownLabel ?? "Valitse artikkeli"}
        />
      </div>

      <Outlet />
    </Page>
  );
}

// ---------------------------------------------------------------------------
// Faktiot Layout — wraps all /world/faktiot/* routes
// ---------------------------------------------------------------------------
function FaktiotLayout({
  factiotEntries,
  basePath,
}: {
  factiotEntries: WorldEntry[];
  basePath: string;
}) {
  const { pathname } = useLocation();
  const lastSegment = pathname.split("/").filter(Boolean).pop() ?? "";
  const isIndexPage = lastSegment === "faktiot";
  const currentEntry = isIndexPage
    ? null
    : (factiotEntries.find((e) => e.id === lastSegment) ?? factiotEntries[0]);

  const categoryBasePath = `${basePath}/faktiot`;

  return (
    <Page>
      <div className="px-4 tablet:px-0 pt-4">
        <TopNavList className="hidden tablet:flex">
          <TopNavLink variant="parent" to={basePath || "/world"}>
            Maailma
          </TopNavLink>
          {factiotEntries.map((entry) => (
            <TopNavLink key={entry.id} to={`${categoryBasePath}/${entry.id}`}>
              {entry.title}
            </TopNavLink>
          ))}
        </TopNavList>

        <TopNavDropdown
          className="tablet:hidden"
          currentId={currentEntry?.id ?? ""}
          items={factiotEntries.map((entry) => ({
            id: entry.id,
            label: entry.title,
            to: `${categoryBasePath}/${entry.id}`,
          }))}
          label="Valitse faktio"
        />
      </div>

      <Outlet />
    </Page>
  );
}

// ---------------------------------------------------------------------------
// Faktiot Hub — power triad + all factions grid at /world/faktiot
// ---------------------------------------------------------------------------
function FaktiotHub({
  factiotEntries,
  stationEntries,
  basePath,
}: {
  factiotEntries: WorldEntry[];
  stationEntries: WorldEntry[];
  basePath: string;
}) {
  const getStationCount = (factionId: string) =>
    stationEntries.filter((s) => s.ruling_faction?.includes(factionId)).length;

  const getSubfactionCount = (factionId: string) =>
    factiotEntries.filter((e) => e.parent === factionId || e.secondary_parent === factionId).length;

  const ekklesiaEntry = factiotEntries.find((e) => e.id === "ekklesia");
  const tuhkanEntry = factiotEntries.find((e) => e.id === "tuhkan-puolue");
  const kwEntry = factiotEntries.find((e) => e.id === "kw-konsortio");

  const renderMainCard = (entry: WorldEntry | undefined, className?: string) => {
    if (!entry) return null;
    const def = getFactionById(entry.id);
    const stationCount = getStationCount(entry.id);
    const subCount = getSubfactionCount(entry.id);
    return (
      <EntityCard
        name={entry.title}
        subtitle={entry.description}
        color={def?.color ?? "secondary"}
        secondaryColor={def?.secondaryColor}
        iconName={def?.icon}
        href={`${basePath}/faktiot/${entry.id}`}
        className={className}
      >
        <div className="flex gap-2 mt-1 flex-wrap">
          <Badge variant="ghost">{subCount} alafaktiota</Badge>
          {stationCount > 0 && <Badge variant="ghost">{stationCount} asemaa</Badge>}
        </div>
      </EntityCard>
    );
  };

  return (
    <>
      <HeadingLevelProvider>
        <Hero
          title="Faktiot"
          description="Kynnyksen kolme suurvaltaa jakavat asemien kontrollin alafaktioidensa kanssa — poliittinen atlas."
        />
      </HeadingLevelProvider>

      <PageBody>
        <Breadcrumb
          className="mb-8"
          items={[{ label: "Maailma", to: basePath || "/world" }, { label: "Faktiot" }]}
        />

        {/* Power Triad */}
        <HeadingLevelProvider>
          <TextSection title="Kolme suurvaltaa" className="mb-10">
            <div className="flex flex-col gap-4 max-w-2xl mx-auto mt-4">
              {/* Top: Ekklesia */}
              <div className="flex justify-center">
                {renderMainCard(ekklesiaEntry, "w-full max-w-xs")}
              </div>
              {/* Bottom: Tuhkan puolue + KW-konsortio */}
              <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
                {renderMainCard(tuhkanEntry)}
                {renderMainCard(kwEntry)}
              </div>
            </div>
          </TextSection>

          {/* All factions grid */}
          <TextSection title="Kaikki faktiot">
            <div className="grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4 gap-4 mt-4">
              {factiotEntries
                .filter((entry) => !getHybridFactions().some((h) => h.id === entry.id))
                .map((entry) => {
                  const def = getFactionById(entry.id);
                  const parentDef = entry.parent ? getFactionById(entry.parent) : undefined;
                  return (
                    <EntityCard
                      key={entry.id}
                      name={entry.title}
                      subtitle={entry.description}
                      color={def?.color ?? "secondary"}
                      iconName={def?.icon}
                      parentLabel={parentDef?.name}
                      href={`${basePath}/faktiot/${entry.id}`}
                      variant={entry.parent ? "npc" : "faction"}
                    />
                  );
                })}
            </div>
          </TextSection>

          {/* Hybrid factions section */}
          {getHybridFactions().length > 0 &&
            (() => {
              const hybridEntries = factiotEntries.filter((entry) =>
                getHybridFactions().some((h) => h.id === entry.id),
              );
              if (hybridEntries.length === 0) return null;
              return (
                <TextSection title="Hybridifaktiot">
                  <Text variant="body" className="mb-4">
                    Nämä faktiot yhdistävät kahden suurvallan perinteet ja identiteetit.
                  </Text>
                  <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4">
                    {hybridEntries.map((entry) => {
                      const def = getFactionById(entry.id);
                      const primaryParentDef = entry.parent
                        ? getFactionById(entry.parent)
                        : undefined;
                      const secondaryParentDef = entry.secondary_parent
                        ? getFactionById(entry.secondary_parent)
                        : undefined;
                      const parentLabel = [primaryParentDef?.name, secondaryParentDef?.name]
                        .filter(Boolean)
                        .join(" × ");
                      return (
                        <EntityCard
                          key={entry.id}
                          name={entry.title}
                          subtitle={entry.description}
                          color={def?.color ?? "primary"}
                          secondaryColor={def?.secondaryColor}
                          iconName={def?.icon}
                          parentLabel={parentLabel || undefined}
                          href={`${basePath}/faktiot/${entry.id}`}
                          variant="faction"
                        />
                      );
                    })}
                  </div>
                </TextSection>
              );
            })()}
        </HeadingLevelProvider>
      </PageBody>
    </>
  );
}

// ---------------------------------------------------------------------------
// Faction Detail — single faction or subfaction page at /world/faktiot/:factionId
// ---------------------------------------------------------------------------
function FactionDetail({
  factiotEntries,
  stationEntries,
  basePath,
}: {
  factiotEntries: WorldEntry[];
  stationEntries: WorldEntry[];
  basePath: string;
}) {
  const { factionId } = useParams<{ factionId: string }>();
  const entry = factiotEntries.find((e) => e.id === factionId);

  if (!entry) {
    return <MfeNotFoundRedirect to={`${basePath}/faktiot`} />;
  }

  const def = getFactionById(entry.id);
  const parentDef = entry.parent ? getFactionById(entry.parent) : undefined;
  const secondaryParentDef = entry.secondary_parent
    ? getFactionById(entry.secondary_parent)
    : undefined;
  const subEntries = entry.parent
    ? []
    : factiotEntries.filter((e) => e.parent === entry.id || e.secondary_parent === entry.id);

  const subfactionIds = subEntries.map((s) => s.id);
  const characterEntries = entriesForCategory("hahmot");
  const relatedCharacters = characterEntries.filter((c) => {
    if (c.faction === entry.id || c.subfaction === entry.id) return true;
    if (subfactionIds.includes(c.subfaction ?? "") || subfactionIds.includes(c.faction ?? "")) {
      return true;
    }
    return false;
  });

  const controlledStations = stationEntries.filter((s) => s.ruling_faction?.includes(entry.id));
  const disruptedStations = stationEntries.filter((s) => s.disrupting_factions?.includes(entry.id));

  // Rivals: factions whose stations we disrupt, OR factions that disrupt our stations
  const rivalIds = Array.from(
    new Set([
      // Factions that co-rule stations we disrupt
      ...stationEntries
        .filter((s) => s.disrupting_factions?.includes(entry.id) && s.ruling_faction?.length)
        .flatMap((s) => s.ruling_faction ?? []),
      // Factions that disrupt stations we (co-)rule
      ...stationEntries
        .filter((s) => s.ruling_faction?.includes(entry.id) && s.disrupting_factions?.length)
        .flatMap((s) => s.disrupting_factions ?? []),
    ]),
  );
  const rivals = rivalIds
    .map((id) => getFactionById(id))
    .filter(Boolean) as (typeof factions)[number][];

  const accentColor = def?.color ?? "secondary";

  return (
    <HeadingLevelProvider>
      <Hero
        title={entry.title}
        description={entry.description}
        backgroundImageSrc={entry.image ? resolveRemoteAssetUrl(entry.image) : undefined}
      />

      <PageBody className="grid grid-cols-1 desktop:grid-cols-[2fr_1fr] gap-8">
        <Breadcrumb
          className="col-span-full mb-2"
          items={[
            { label: "Maailma", to: basePath || "/world" },
            { label: "Faktiot", to: `${basePath}/faktiot` },
            ...(parentDef
              ? [{ label: parentDef.name, to: `${basePath}/faktiot/${parentDef.id}` }]
              : []),
            { label: entry.title },
          ]}
        />

        {/* Main content column */}
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Lore */}
          <MarkdownRenderer headingIdPrefix={`faction-${entry.id}`}>
            {entry.content}
          </MarkdownRenderer>

          {/* Subfactions (main factions only) */}
          {subEntries.length > 0 && (
            <TextSection title="Alafaktiot">
              <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4 mt-4">
                {subEntries.map((sub) => {
                  const subDef = getFactionById(sub.id);
                  return (
                    <EntityCard
                      key={sub.id}
                      name={sub.title}
                      subtitle={sub.description}
                      color={subDef?.color ?? accentColor}
                      secondaryColor={subDef?.secondaryColor}
                      iconName={subDef?.icon}
                      href={`${basePath}/faktiot/${sub.id}`}
                      variant="npc"
                    />
                  );
                })}
              </div>
            </TextSection>
          )}

          {/* Faction NPCs */}
          {relatedCharacters.length > 0 ? (
            <TextSection title="Merkittävät hahmot">
              <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4 mt-4">
                {relatedCharacters.map((char) => {
                  const charDef = char.faction ? getFactionById(char.faction) : undefined;
                  const charColor =
                    (char.color as "primary" | "secondary" | "accent") ??
                    charDef?.color ??
                    accentColor;
                  return (
                    <EntityCard
                      key={char.id}
                      name={char.title}
                      subtitle={char.role || char.description}
                      color={charColor}
                      secondaryColor={charDef?.secondaryColor}
                      parentLabel={char.parent_label ?? charDef?.name}
                      href={`${basePath}/hahmot/${char.id}`}
                      variant="npc"
                    />
                  );
                })}
              </div>
            </TextSection>
          ) : (
            <TextSection title="Merkittävät hahmot">
              <div className="mt-4">
                <NoticePanel variant="info">
                  Tämän faktion merkittävät hahmot dokumentoidaan tähän myöhemmin.
                </NoticePanel>
              </div>
            </TextSection>
          )}

          {/* Controlled stations */}
          {controlledStations.length > 0 && (
            <TextSection title="Hallitut asemat">
              <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4 mt-4">
                {controlledStations.map((station) => (
                  <a
                    key={station.id}
                    href={`${basePath}/kynnys/${station.id}`}
                    className="no-underline text-inherit"
                  >
                    <Card variant="interactive" className="h-full cursor-pointer">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle>{station.title}</CardTitle>
                          {station.tension && (
                            <Text
                              variant="caption"
                              className="text-xs uppercase tracking-widest text-[var(--theme-primary)] shrink-0 mt-0.5"
                            >
                              {station.tension}
                            </Text>
                          )}
                        </div>
                      </CardHeader>
                      {station.description && (
                        <CardContent>
                          <Text className="text-sm">{station.description}</Text>
                        </CardContent>
                      )}
                    </Card>
                  </a>
                ))}
              </div>
            </TextSection>
          )}
        </div>

        {/* Sidebar */}
        <PageAside sticky>
          <div className="space-y-4">
            {/* Parent faction link (subfactions only) */}
            {(parentDef || secondaryParentDef) && (
              <Card variant="outline">
                <CardHeader>
                  <CardTitle>Emofaktio</CardTitle>
                </CardHeader>
                <CardContent variant="dense">
                  <div className="space-y-1.5">
                    {parentDef && (
                      <FactionBadge
                        factionName={parentDef.name}
                        color={parentDef.color}
                        iconName={parentDef.icon}
                        href={`${basePath}/faktiot/${parentDef.id}`}
                        variant="card"
                        className="w-full"
                      />
                    )}
                    {secondaryParentDef && (
                      <FactionBadge
                        factionName={secondaryParentDef.name}
                        color={secondaryParentDef.color}
                        iconName={secondaryParentDef.icon}
                        href={`${basePath}/faktiot/${secondaryParentDef.id}`}
                        variant="card"
                        className="w-full"
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick stats */}
            <Card variant="outline">
              <CardHeader>
                <CardTitle>Tilastot</CardTitle>
              </CardHeader>
              <CardContent variant="dense">
                <dl className="space-y-1.5 text-sm">
                  <div className="flex items-baseline justify-between gap-2">
                    <dt>
                      <Text variant="caption" className="uppercase tracking-wider">
                        Hallittuja asemia
                      </Text>
                    </dt>
                    <dd className="font-heading font-bold text-lg tabular-nums text-[var(--theme-primary)]">
                      {controlledStations.length}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <dt>
                      <Text variant="caption" className="uppercase tracking-wider">
                        Häirittyä asemaa
                      </Text>
                    </dt>
                    <dd className="font-heading font-bold text-lg tabular-nums text-[var(--theme-primary)]">
                      {disruptedStations.length}
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            {/* Rivals */}
            {rivals.length > 0 && (
              <Card variant="outline">
                <CardHeader>
                  <CardTitle>Kilpailijat</CardTitle>
                </CardHeader>
                <CardContent variant="dense">
                  <div className="space-y-1.5">
                    {rivals.map((rival) => (
                      <FactionBadge
                        key={rival.id}
                        factionName={rival.name}
                        color={rival.color}
                        secondaryColor={rival.secondaryColor}
                        iconName={rival.icon}
                        href={`${basePath}/faktiot/${rival.id}`}
                        variant="card"
                        className="w-full"
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Subfaction list (main factions only) */}
            {!entry.parent && subEntries.length > 0 && (
              <Card variant="outline">
                <CardHeader>
                  <CardTitle>Alafaktiot</CardTitle>
                </CardHeader>
                <CardContent variant="dense">
                  <div className="space-y-1.5">
                    {subEntries.map((sub) => {
                      const subDef = getFactionById(sub.id);
                      return (
                        <FactionBadge
                          key={sub.id}
                          factionName={sub.title}
                          color={subDef?.color ?? accentColor}
                          secondaryColor={subDef?.secondaryColor}
                          iconName={subDef?.icon}
                          href={`${basePath}/faktiot/${sub.id}`}
                          variant="card"
                          className="w-full"
                        />
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </PageAside>
      </PageBody>
    </HeadingLevelProvider>
  );
}

// ---------------------------------------------------------------------------
// Characters Layout — wraps all /world/hahmot/* routes
// ---------------------------------------------------------------------------
function CharactersLayout({
  characterEntries,
  basePath,
}: {
  characterEntries: WorldEntry[];
  basePath: string;
}) {
  const { pathname } = useLocation();
  const lastSegment = pathname.split("/").filter(Boolean).pop() ?? "";
  const isIndexPage = lastSegment === "hahmot";
  const currentEntry = isIndexPage
    ? null
    : (characterEntries.find((e) => e.id === lastSegment) ?? characterEntries[0]);

  const categoryBasePath = `${basePath}/hahmot`;

  return (
    <Page>
      <div className="px-4 tablet:px-0 pt-4">
        {/* Desktop: tab bar with parent back-link */}
        <TopNavList className="hidden tablet:flex">
          <TopNavLink variant="parent" to={basePath || "/world"}>
            Maailma
          </TopNavLink>
          <TopNavLink to={categoryBasePath}>Kaikki henkilöt</TopNavLink>
        </TopNavList>

        {/* Mobile: dropdown selector */}
        <TopNavDropdown
          className="tablet:hidden"
          currentId={currentEntry?.id ?? "all"}
          items={[
            { id: "all", label: "Kaikki henkilöt", to: categoryBasePath },
            ...characterEntries.map((entry) => ({
              id: entry.id,
              label: entry.title,
              to: `${categoryBasePath}/${entry.id}`,
            })),
          ]}
          label="Valitse henkilö"
        />
      </div>

      <Outlet />
    </Page>
  );
}

// ---------------------------------------------------------------------------
// Characters Index — card grid of all characters at /world/hahmot
// ---------------------------------------------------------------------------
function CharactersIndex({
  characterEntries,
  basePath,
}: {
  characterEntries: WorldEntry[];
  basePath: string;
}) {
  const [selectedFaction, setSelectedFaction] = useState<string>("all");

  const filterOptions = [
    { id: "all", label: "Kaikki" },
    { id: "kw-konsortio", label: "KW-konsortio" },
    { id: "ekklesia", label: "Ekklesia" },
    { id: "tuhkan-puolue", label: "Tuhkan puolue" },
    { id: "other", label: "Riippumattomat & Muut" },
  ];

  const filteredEntries = characterEntries.filter((c) => {
    if (selectedFaction === "all") return true;
    if (selectedFaction === "other") {
      return (
        !c.faction ||
        (c.faction !== "kw-konsortio" && c.faction !== "ekklesia" && c.faction !== "tuhkan-puolue")
      );
    }
    return c.faction === selectedFaction;
  });

  return (
    <>
      <HeadingLevelProvider>
        <Hero
          title="Henkilöt"
          description="Kynnyksen vaikuttajat, virkamiehet, toisinajattelijat ja operaattorit asemien ja faktioiden taustalla."
        />
      </HeadingLevelProvider>

      <PageBody>
        <Breadcrumb
          className="mb-6"
          items={[{ label: "Maailma", to: basePath || "/world" }, { label: "Henkilöt" }]}
        />

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          {filterOptions.map((opt) => {
            const isActive = selectedFaction === opt.id;
            const count =
              opt.id === "all"
                ? characterEntries.length
                : characterEntries.filter((c) => {
                    if (opt.id === "other") {
                      return (
                        !c.faction ||
                        (c.faction !== "kw-konsortio" &&
                          c.faction !== "ekklesia" &&
                          c.faction !== "tuhkan-puolue")
                      );
                    }
                    return c.faction === opt.id;
                  }).length;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedFaction(opt.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer border",
                  isActive
                    ? "bg-[var(--theme-primary)] text-[var(--theme-primary-foreground)] border-transparent shadow-sm"
                    : "bg-[var(--theme-card)] text-[var(--theme-text-muted)] border-[var(--theme-border-soft)] hover:border-[var(--theme-border-medium)] hover:text-[var(--theme-text)]",
                )}
              >
                {opt.label}
                <span className="ml-1.5 opacity-70 text-xs">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Grid of character cards */}
        <HeadingLevelProvider>
          <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-6 animate-in fade-in duration-300">
            {filteredEntries.map((char) => {
              const factionDef = char.faction ? getFactionById(char.faction) : undefined;
              const cardColor =
                (char.color as "primary" | "secondary" | "accent") ??
                factionDef?.color ??
                "secondary";

              return (
                <EntityCard
                  key={char.id}
                  name={char.title}
                  subtitle={char.role || char.description}
                  color={cardColor}
                  secondaryColor={factionDef?.secondaryColor}
                  parentLabel={char.parent_label ?? factionDef?.name}
                  href={`${basePath}/hahmot/${char.id}`}
                  variant="npc"
                />
              );
            })}
          </div>
        </HeadingLevelProvider>
      </PageBody>
    </>
  );
}

// ---------------------------------------------------------------------------
// Character Detail — single character page at /world/hahmot/:characterId
// ---------------------------------------------------------------------------
function CharacterDetail({
  characterEntries,
  basePath,
}: {
  characterEntries: WorldEntry[];
  basePath: string;
}) {
  const { characterId } = useParams<{ characterId: string }>();
  const entry = characterEntries.find((e) => e.id === characterId);

  if (!entry) {
    return <MfeNotFoundRedirect to={`${basePath}/hahmot`} />;
  }

  const factionDef = entry.faction ? getFactionById(entry.faction) : undefined;
  const subfactionDef = entry.subfaction ? getFactionById(entry.subfaction) : undefined;

  return (
    <>
      <HeadingLevelProvider>
        <Hero title={entry.title} description={entry.role || entry.description} />
      </HeadingLevelProvider>

      <PageBody className="grid grid-cols-1 desktop:grid-cols-[2fr_1fr] gap-8">
        <Breadcrumb
          className="col-span-full mb-2"
          items={[
            { label: "Maailma", to: basePath || "/world" },
            { label: "Henkilöt", to: `${basePath}/hahmot` },
            { label: entry.title },
          ]}
        />

        {/* Main biography / dossier content */}
        <div className="animate-in fade-in duration-500 space-y-6">
          <HeadingLevelProvider>
            <MarkdownRenderer headingIdPrefix={`character-${entry.id}`}>
              {entry.content}
            </MarkdownRenderer>
          </HeadingLevelProvider>
        </div>

        {/* Sidebar with affiliation and status */}
        <PageAside sticky>
          <HeadingLevelProvider>
            <div className="space-y-4">
              {/* Status / Role Card */}
              <Card variant="outline">
                <CardHeader>
                  <CardTitle>Tiedot</CardTitle>
                </CardHeader>
                <CardContent variant="dense">
                  <div className="space-y-3">
                    {entry.role && (
                      <div>
                        <Text
                          variant="caption"
                          className="text-xs uppercase tracking-wider block mb-0.5"
                        >
                          Rooli
                        </Text>
                        <Text className="text-sm font-semibold">{entry.role}</Text>
                      </div>
                    )}
                    {entry.status && (
                      <div>
                        <Text
                          variant="caption"
                          className="text-xs uppercase tracking-wider block mb-0.5"
                        >
                          Status
                        </Text>
                        <div className="inline-block mt-0.5">
                          <Badge
                            variant={
                              entry.status === "Aktiivinen"
                                ? "highlight"
                                : entry.status === "Edesmennyt"
                                  ? "outline"
                                  : "ghost"
                            }
                          >
                            {entry.status}
                          </Badge>
                        </div>
                      </div>
                    )}
                    {entry.station && (
                      <div>
                        <Text
                          variant="caption"
                          className="text-xs uppercase tracking-wider block mb-0.5"
                        >
                          Sijainti / Asema
                        </Text>
                        <a
                          href={`${basePath}/kynnys/${entry.station}`}
                          className="text-sm font-medium text-[var(--theme-primary)] hover:underline inline-flex items-center gap-1 mt-0.5"
                        >
                          {entry.station_name || entry.station} →
                        </a>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Faction card */}
              {(factionDef || subfactionDef || entry.parent_label) && (
                <Card variant="outline">
                  <CardHeader>
                    <CardTitle>Ryhmittymä</CardTitle>
                  </CardHeader>
                  <CardContent variant="dense">
                    <div className="space-y-2">
                      {factionDef && (
                        <FactionBadge
                          factionName={factionDef.name}
                          color={factionDef.color}
                          secondaryColor={factionDef.secondaryColor}
                          iconName={factionDef.icon}
                          href={`${basePath}/faktiot/${factionDef.id}`}
                          variant="card"
                          className="w-full"
                        />
                      )}
                      {subfactionDef && (
                        <FactionBadge
                          factionName={subfactionDef.name}
                          color={subfactionDef.color}
                          iconName={subfactionDef.icon}
                          href={`${basePath}/faktiot/${subfactionDef.id}`}
                          variant="card"
                          className="w-full"
                        />
                      )}
                      {!factionDef && !subfactionDef && entry.parent_label && (
                        <Text className="text-sm font-medium">{entry.parent_label}</Text>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </HeadingLevelProvider>
        </PageAside>
      </PageBody>
    </>
  );
}

// ---------------------------------------------------------------------------
// Root App component
// ---------------------------------------------------------------------------
function AppRoutes() {
  const { pathname } = useLocation();

  const getBasePath = (): string => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return "/world";
    if (segments[0] === "world") return "/world";
    if (worldCategories.some((c) => c.id === segments[0])) return "";
    return `/${segments[0]}`;
  };

  const basePath = getBasePath();

  return (
    <Routes>
      {/* Hub landing */}
      <Route index element={<WorldHub basePath={basePath} />} />

      {/* Faktiot routes — custom hub + faction detail layout */}
      <Route
        path="faktiot"
        element={
          <FaktiotLayout factiotEntries={entriesForCategory("faktiot")} basePath={basePath} />
        }
      >
        <Route
          index
          element={
            <FaktiotHub
              factiotEntries={entriesForCategory("faktiot")}
              stationEntries={entriesForCategory("kynnys")}
              basePath={basePath}
            />
          }
        />
        <Route
          path=":factionId"
          element={
            <FactionDetail
              factiotEntries={entriesForCategory("faktiot")}
              stationEntries={entriesForCategory("kynnys")}
              basePath={basePath}
            />
          }
        />
      </Route>

      {/* Hahmot / Henkilöt routes */}
      <Route
        path="hahmot"
        element={
          <CharactersLayout characterEntries={entriesForCategory("hahmot")} basePath={basePath} />
        }
      >
        <Route
          index
          element={
            <CharactersIndex characterEntries={entriesForCategory("hahmot")} basePath={basePath} />
          }
        />
        <Route
          path=":characterId"
          element={
            <CharacterDetail characterEntries={entriesForCategory("hahmot")} basePath={basePath} />
          }
        />
      </Route>

      {/* Pyhimykset routes — dynamic DB-backed rumor archive */}
      <Route path="pyhimykset" element={<SaintsLayout basePath={basePath} />}>
        <Route index element={<SaintsIndex basePath={basePath} />} />
        <Route path=":rollCode" element={<SaintDetail basePath={basePath} />} />
      </Route>

      {/* All other category routes */}
      {worldCategories
        .filter((c) => c.id !== "faktiot" && c.id !== "hahmot" && c.id !== "pyhimykset")
        .map((category) => {
          const categoryEntries = entriesForCategory(category.id);

          return (
            <Route
              key={category.id}
              path={category.id}
              element={
                <KynnysLayout
                  categoryEntries={categoryEntries}
                  categoryId={category.id}
                  basePath={basePath}
                />
              }
            >
              <Route
                index
                element={
                  <KynnysIndex
                    categoryEntries={categoryEntries}
                    categoryId={category.id}
                    basePath={basePath}
                  />
                }
              />
              <Route
                path=":stationId"
                element={<StationDetail categoryEntries={categoryEntries} basePath={basePath} />}
              />
            </Route>
          );
        })}

      {/* Fallback */}
      <Route path="*" element={<MfeNotFoundRedirect to={basePath || "/world"} />} />
    </Routes>
  );
}

function App() {
  return <AppRoutes />;
}

export default App;
