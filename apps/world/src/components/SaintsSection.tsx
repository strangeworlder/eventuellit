import { useAuth } from "@repo/auth/use-auth";
import { Badge } from "@repo/ui/components/Badge";
import { Breadcrumb } from "@repo/ui/components/Breadcrumb";
import { Button } from "@repo/ui/components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/components/Card";
import { ConfirmDialog } from "@repo/ui/components/ConfirmDialog";
import { DiceIcon } from "@repo/ui/components/DiceIcon";
import { EmptyState } from "@repo/ui/components/EmptyState";
import { FieldError } from "@repo/ui/components/FieldError";
import { Heading, HeadingLevelProvider } from "@repo/ui/components/Heading";
import { Hero } from "@repo/ui/components/Hero";
import { Icon } from "@repo/ui/components/Icon";
import { Input } from "@repo/ui/components/Input";
import { Stack } from "@repo/ui/components/Layout";
import { Link } from "@repo/ui/components/Link";
import { LoadingState } from "@repo/ui/components/LoadingState";
import { MarkdownRenderer } from "@repo/ui/components/Markdown";
import { NoticePanel } from "@repo/ui/components/NoticePanel";
import { Page, PageAside, PageBody } from "@repo/ui/components/Page";
import { RadioGroup, RadioGroupItem } from "@repo/ui/components/RadioGroup";
import { Select } from "@repo/ui/components/Select";
import { Text } from "@repo/ui/components/Text";
import { TextArea } from "@repo/ui/components/TextArea";
import { TextSection } from "@repo/ui/components/TextSection";
import { requestToast } from "@repo/ui/components/Toast";
import { ToolButton } from "@repo/ui/components/ToolButton";
import { TopNavDropdown, TopNavLink, TopNavList } from "@repo/ui/components/TopNav";
import { type CSSProperties, useEffect, useMemo, useState } from "react";
import { Outlet, Link as RouterLink, useLocation, useParams } from "react-router-dom";
import {
  type SaintNoteItem,
  type SaintSummary,
  type SigningCharacterOption,
  type SigningEpisodeOption,
  useCreateSaintNote,
  useDeleteSaintNote,
  useSaint,
  useSaintSigningOptions,
  useSaints,
  useUpdateSaint,
  useUpdateSaintNote,
} from "../api/saints";

/** Scoped royal-purple override matching TyrannyRollBadge in apps/episodes. */
const royalPurpleScope = {
  "--theme-primary": "var(--color-royal-purple-500)",
  "--theme-primary-foreground": "var(--color-royal-purple-foreground)",
  "--theme-secondary": "var(--color-royal-purple-400)",
  "--theme-secondary-foreground": "var(--color-royal-purple-foreground)",
} as CSSProperties;

function getSaintCodeLabel(saint: Pick<SaintSummary, "rollCode" | "isCanonical">): string {
  return saint.isCanonical ? `Vaara ${saint.rollCode}` : `Poikkeus ${saint.rollCode}`;
}

function formatNoteTimestamp(createdAtIso: string, updatedAtIso: string): string {
  const created = new Date(createdAtIso);
  const updated = new Date(updatedAtIso);
  if (Number.isNaN(created.getTime())) return "";

  const createdLabel = created.toLocaleDateString("fi-FI", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });

  if (
    !Number.isNaN(updated.getTime()) &&
    Math.abs(updated.getTime() - created.getTime()) > 60_000
  ) {
    const updatedLabel = updated.toLocaleDateString("fi-FI", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });
    return createdLabel === updatedLabel
      ? `${createdLabel} (muokattu)`
      : `${createdLabel} · muokattu ${updatedLabel}`;
  }

  return createdLabel;
}

// ---------------------------------------------------------------------------
// Layout — wraps /world/pyhimykset and /world/pyhimykset/:rollCode
// ---------------------------------------------------------------------------
export function SaintsLayout({ basePath }: { basePath: string }) {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const viewerKey = user ? `${user.id}:${user.role}` : "anon";
  const { data } = useSaints(viewerKey);
  const saintsList = data?.saints ?? [];

  const categoryBasePath = `${basePath}/pyhimykset`;
  const segments = pathname.split("/").filter(Boolean);
  const pyhimyksetIdx = segments.indexOf("pyhimykset");
  const rawActiveRoll =
    pyhimyksetIdx >= 0 && segments[pyhimyksetIdx + 1]
      ? decodeURIComponent(segments[pyhimyksetIdx + 1]).toUpperCase()
      : "";

  const dropdownItems = useMemo(
    () => [
      { id: "all", label: "Kaikki pyhimykset", to: categoryBasePath },
      ...saintsList.map((saint) => ({
        id: saint.rollCode,
        label: `${saint.rollCode} · ${saint.displayName}`,
        to: `${categoryBasePath}/${encodeURIComponent(saint.rollCode)}`,
      })),
    ],
    [saintsList, categoryBasePath],
  );

  return (
    <Page>
      <div className="px-4 tablet:px-0 pt-4">
        <TopNavList className="hidden tablet:flex">
          <TopNavLink variant="parent" to={basePath || "/world"}>
            Maailma
          </TopNavLink>
          <TopNavLink to={categoryBasePath} end>
            Kaikki pyhimykset
          </TopNavLink>
          {saintsList.map((saint) => (
            <TopNavLink
              key={saint.rollCode}
              to={`${categoryBasePath}/${encodeURIComponent(saint.rollCode)}`}
            >
              {saint.isRevealed ? `${saint.rollCode} · ${saint.displayName}` : saint.rollCode}
            </TopNavLink>
          ))}
        </TopNavList>

        <TopNavDropdown
          className="tablet:hidden"
          currentId={rawActiveRoll || "all"}
          items={dropdownItems}
          label="Valitse pyhimys"
        />
      </div>

      <Outlet />
    </Page>
  );
}

// ---------------------------------------------------------------------------
// Card for a single saint in the index grid
// ---------------------------------------------------------------------------
function SaintIndexCard({
  saint,
  basePath,
  isGm,
  notesVisible,
}: {
  saint: SaintSummary;
  basePath: string;
  isGm: boolean;
  notesVisible: boolean;
}) {
  const publishedCount = saint.appearances.filter((a) => a.isPublished).length;
  const draftCount = saint.appearances.filter((a) => !a.isPublished).length;
  const href = `${basePath}/pyhimykset/${encodeURIComponent(saint.rollCode)}`;

  return (
    <RouterLink to={href} className="block no-underline text-inherit h-full">
      <Card variant="interactive" className="h-full cursor-pointer">
        <CardHeader>
          <Stack direction="row" align="center" justify="between" gap={3}>
            <Stack gap={1}>
              <Text variant="label">{getSaintCodeLabel(saint)}</Text>
              <CardTitle>{saint.displayName}</CardTitle>
            </Stack>
            <div style={royalPurpleScope} className="shrink-0">
              <DiceIcon
                faces={12}
                value={saint.rollCode}
                size="md"
                active={saint.isRevealed}
                hideValue={false}
                aria-hidden="true"
              />
            </div>
          </Stack>
        </CardHeader>
        <CardContent>
          <Stack gap={3}>
            {isGm && !saint.isRevealed && saint.gmName && (
              <div>
                <Badge variant="ghost" icon="lock">
                  {`Piilotettu: ${saint.gmName}`}
                </Badge>
              </div>
            )}

            <Text variant={publishedCount > 0 ? "small" : "muted"}>
              {publishedCount > 0
                ? publishedCount === 1
                  ? "Nähty 1 jaksossa"
                  : `Nähty ${publishedCount} jaksossa`
                : "Ei vahvistettuja havaintoja"}
            </Text>

            <Stack direction="row" gap={2} wrap>
              {saint.appearances
                .filter((a) => a.isPublished)
                .map((ep) => (
                  <Badge key={ep.episodeId} variant="outline">
                    {ep.title}
                  </Badge>
                ))}
              {isGm && draftCount > 0 && (
                <Badge variant="ghost">
                  {draftCount === 1 ? "+1 luonnosjakso" : `+${draftCount} luonnosjaksoa`}
                </Badge>
              )}
              {notesVisible && saint.noteCount !== null && saint.noteCount > 0 && (
                <Badge variant="highlight">
                  {saint.noteCount === 1 ? "1 kuulopuhe" : `${saint.noteCount} kuulopuhetta`}
                </Badge>
              )}
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </RouterLink>
  );
}

// ---------------------------------------------------------------------------
// Index Page — /world/pyhimykset
// ---------------------------------------------------------------------------
export function SaintsIndex({ basePath }: { basePath: string }) {
  const { user, isLoggedIn } = useAuth();
  const isGm = user?.role === "gm";
  const viewerKey = user ? `${user.id}:${user.role}` : "anon";
  const { data, isLoading, isError } = useSaints(viewerKey);

  const canonicalSaints = useMemo(
    () => (data?.saints ?? []).filter((s) => s.isCanonical),
    [data?.saints],
  );
  const anomalySaints = useMemo(
    () => (data?.saints ?? []).filter((s) => !s.isCanonical),
    [data?.saints],
  );

  return (
    <>
      <HeadingLevelProvider>
        <Hero
          title="Pyhimykset"
          description="Syklin kaksitoista vaaratasoa — vain kuullut nimet, esiintymisjaksot ja miehistön omat kuulopuheet."
        />
      </HeadingLevelProvider>

      <PageBody>
        <Breadcrumb
          className="mb-6"
          items={[{ label: "Maailma", to: basePath || "/world" }, { label: "Pyhimykset" }]}
        />

        <HeadingLevelProvider>
          <Stack gap={6}>
            <NoticePanel variant="info" title="Kuulopuhearkisto">
              <Stack gap={2}>
                <Text variant="small">
                  Tällä sivulla ei ole virallista pelinjohtajan tietoa pyhimysten luonteesta. Nimi
                  kirjautuu näkyviin vasta, kun pyhimys on kohdattu julkaistussa jaksossa. Kaikki
                  muu perustuu hahmojen omiin havaintoihin ja huhuihin.
                </Text>
                {!isLoggedIn && (
                  <Text variant="small">
                    <Link href="/kirjaudu">Kirjaudu sisään</Link> nähdäksesi pelaajien kuulopuheet
                    ja lisätäksesi omia muistiinpanojasi.
                  </Text>
                )}
              </Stack>
            </NoticePanel>

            {isLoading ? (
              <LoadingState message="Ladataan pyhimysarkistoa..." />
            ) : isError ? (
              <NoticePanel variant="error" title="Virhe">
                <Text variant="small">Pyhimysarkiston lataaminen epäonnistui.</Text>
              </NoticePanel>
            ) : (
              <>
                <TextSection title="Syklin asteikko (1–12)">
                  <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4 mt-4">
                    {canonicalSaints.map((saint) => (
                      <SaintIndexCard
                        key={saint.rollCode}
                        saint={saint}
                        basePath={basePath}
                        isGm={isGm}
                        notesVisible={Boolean(data?.notesVisible)}
                      />
                    ))}
                  </div>
                </TextSection>

                {anomalySaints.length > 0 && (
                  <TextSection title="Poikkeushavainnot">
                    <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4 mt-4">
                      {anomalySaints.map((saint) => (
                        <SaintIndexCard
                          key={saint.rollCode}
                          saint={saint}
                          basePath={basePath}
                          isGm={isGm}
                          notesVisible={Boolean(data?.notesVisible)}
                        />
                      ))}
                    </div>
                  </TextSection>
                )}
              </>
            )}
          </Stack>
        </HeadingLevelProvider>
      </PageBody>
    </>
  );
}

// ---------------------------------------------------------------------------
// Note Form — shared between create and edit
// ---------------------------------------------------------------------------
interface SaintNoteFormProps {
  mode: "create" | "edit";
  isGm: boolean;
  characters: SigningCharacterOption[];
  episodes: SigningEpisodeOption[];
  initialTitle?: string;
  initialContent?: string;
  initialCharacterId?: number | null;
  initialCustomSignature?: string;
  initialEpisodeId?: number | null;
  isSubmitting: boolean;
  submitLabel: string;
  onSubmit: (payload: {
    characterId: number | null;
    customSignature: string | null;
    episodeId: number | null;
    title: string | null;
    content: string;
  }) => void;
  onCancel: () => void;
  onRequestDelete?: () => void;
  isDeleting?: boolean;
}

function SaintNoteForm({
  mode,
  isGm,
  characters,
  episodes,
  initialTitle = "",
  initialContent = "",
  initialCharacterId,
  initialCustomSignature = "",
  initialEpisodeId = null,
  isSubmitting,
  submitLabel,
  onSubmit,
  onCancel,
  onRequestDelete,
  isDeleting = false,
}: SaintNoteFormProps) {
  const defaultSignMode =
    isGm &&
    (initialCharacterId === null || (initialCharacterId === undefined && characters.length === 0))
      ? "custom"
      : "character";

  const [signMode, setSignMode] = useState<"character" | "custom">(defaultSignMode);
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>(() => {
    if (initialCharacterId !== null && initialCharacterId !== undefined) {
      return String(initialCharacterId);
    }
    return characters[0] ? String(characters[0].id) : "";
  });
  const [customSignature, setCustomSignature] = useState(initialCustomSignature);
  const [title, setTitle] = useState(initialTitle);
  const [episodeId, setEpisodeId] = useState<string>(
    initialEpisodeId !== null ? String(initialEpisodeId) : "",
  );
  const [content, setContent] = useState(initialContent);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (signMode === "character" && !selectedCharacterId && characters[0]) {
      setSelectedCharacterId(String(characters[0].id));
    }
  }, [signMode, selectedCharacterId, characters]);

  const characterOptions = useMemo(
    () =>
      characters.map((c) => ({
        value: String(c.id),
        label: c.removedFromPlayAt ? `${c.name} (poistunut pelistä)` : c.name,
      })),
    [characters],
  );

  const episodeOptions = useMemo(
    () => [
      { value: "", label: "Yleinen (ei jaksolinkkiä)" },
      ...episodes.map((ep) => ({
        value: String(ep.id),
        label: `#${String(ep.order).padStart(2, "0")} ${ep.title}`,
      })),
    ],
    [episodes],
  );

  const handleSubmit = () => {
    const trimmedContent = content.trim();
    if (!trimmedContent) {
      setError("Kirjoita muistiinpanon sisältö.");
      return;
    }

    if (signMode === "character") {
      if (!selectedCharacterId) {
        setError("Valitse hahmo allekirjoitukseksi.");
        return;
      }
      setError(null);
      onSubmit({
        characterId: Number(selectedCharacterId),
        customSignature: null,
        episodeId: episodeId ? Number(episodeId) : null,
        title: title.trim() ? title.trim() : null,
        content: trimmedContent,
      });
      return;
    }

    const trimmedCustom = customSignature.trim();
    if (!trimmedCustom) {
      setError("Anna allekirjoitus muistiinpanolle.");
      return;
    }

    setError(null);
    onSubmit({
      characterId: null,
      customSignature: trimmedCustom,
      episodeId: episodeId ? Number(episodeId) : null,
      title: title.trim() ? title.trim() : null,
      content: trimmedContent,
    });
  };

  return (
    <Card variant="highlight">
      <CardHeader>
        <CardTitle>
          {mode === "create" ? "Uusi kuulopuhe tai havainto" : "Muokkaa muistiinpanoa"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Stack gap={4}>
          {isGm && characters.length > 0 && (
            <RadioGroup
              name={`saint-sign-mode-${mode}`}
              label="Allekirjoitustapa"
              orientation="horizontal"
              value={signMode}
              onValueChange={(value) => {
                setSignMode(value === "custom" ? "custom" : "character");
                if (error) setError(null);
              }}
            >
              <RadioGroupItem value="character" label="Oma hahmo" />
              <RadioGroupItem value="custom" label="Vapaa allekirjoitus" />
            </RadioGroup>
          )}

          {signMode === "character" ? (
            <Select
              label="Allekirjoittava hahmo"
              placeholder="Valitse hahmo"
              value={selectedCharacterId}
              onChange={(e) => {
                setSelectedCharacterId(e.target.value);
                if (error) setError(null);
              }}
              options={characterOptions}
            />
          ) : (
            <Input
              label="Allekirjoitus (vapaa lähde)"
              placeholder="Esim. Alatasojen huhu, Kuollut radioasema..."
              value={customSignature}
              onChange={(e) => {
                setCustomSignature(e.target.value);
                if (error) setError(null);
              }}
            />
          )}

          <Input
            label="Otsikko (valinnainen)"
            placeholder="Esim. Havainto huoltotunnelissa, teoria vaaratasosta..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {episodes.length > 0 && (
            <Select
              label="Liitä jaksoon (valinnainen)"
              value={episodeId}
              onChange={(e) => setEpisodeId(e.target.value)}
              options={episodeOptions}
            />
          )}

          <TextArea
            label="Kuulopuhe / havainto (Markdown tuettu)"
            rows={6}
            placeholder="Kirjoita mitä hahmosi näki, kuuli tai epäilee..."
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (error) setError(null);
            }}
          />

          {error && <FieldError>{error}</FieldError>}

          <Stack direction="row" justify="between" align="center" gap={3} wrap>
            <Stack direction="row" gap={3} wrap>
              <Button
                onClick={handleSubmit}
                loading={isSubmitting}
                loadingMessage="Tallennetaan..."
                disabled={isDeleting}
              >
                {submitLabel}
              </Button>
              <Button variant="outline" onClick={onCancel} disabled={isSubmitting || isDeleting}>
                Peruuta
              </Button>
            </Stack>

            {mode === "edit" && onRequestDelete && (
              <Button
                variant="danger"
                onClick={onRequestDelete}
                loading={isDeleting}
                loadingMessage="Poistetaan..."
                disabled={isSubmitting}
              >
                Poista
              </Button>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Single Note Card
// ---------------------------------------------------------------------------
function SaintNoteCard({
  rollCode,
  note,
  isGm,
  characters,
  episodes,
}: {
  rollCode: string;
  note: SaintNoteItem;
  isGm: boolean;
  characters: SigningCharacterOption[];
  episodes: SigningEpisodeOption[];
}) {
  const updateMutation = useUpdateSaintNote(rollCode);
  const deleteMutation = useDeleteSaintNote(rollCode);

  const [isEditing, setIsEditing] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const isModerationDelete = !note.canEdit && note.canDelete && isGm;

  const handleSave = (payload: {
    characterId: number | null;
    customSignature: string | null;
    episodeId: number | null;
    title: string | null;
    content: string;
  }) => {
    updateMutation.mutate(
      { noteId: note.id, ...payload },
      {
        onSuccess: () => {
          setIsEditing(false);
          requestToast({ message: "Muistiinpano tallennettu.", variant: "success" });
        },
        onError: (err) => {
          requestToast({
            message: err instanceof Error ? err.message : "Muistiinpanon tallennus epäonnistui.",
            variant: "error",
          });
        },
      },
    );
  };

  const handleConfirmDelete = () => {
    deleteMutation.mutate(note.id, {
      onSuccess: () => {
        setConfirmDeleteOpen(false);
        setIsEditing(false);
        requestToast({ message: "Muistiinpano poistettu.", variant: "info" });
      },
      onError: (err) => {
        requestToast({
          message: err instanceof Error ? err.message : "Muistiinpanon poisto epäonnistui.",
          variant: "error",
        });
      },
    });
  };

  if (note.canEdit && isEditing) {
    return (
      <>
        <SaintNoteForm
          mode="edit"
          isGm={isGm}
          characters={characters}
          episodes={episodes}
          initialTitle={note.title ?? ""}
          initialContent={note.content}
          initialCharacterId={note.characterId}
          initialCustomSignature={note.characterId === null ? note.authorSignature : ""}
          initialEpisodeId={note.episodeId}
          isSubmitting={updateMutation.isPending}
          isDeleting={deleteMutation.isPending}
          submitLabel="Tallenna muutokset"
          onSubmit={handleSave}
          onCancel={() => setIsEditing(false)}
          onRequestDelete={() => setConfirmDeleteOpen(true)}
        />
        <ConfirmDialog
          open={confirmDeleteOpen}
          onOpenChange={setConfirmDeleteOpen}
          title="Poista muistiinpano?"
          description="Muistiinpano poistetaan pysyvästi. Tätä toimintoa ei voi peruuttaa."
          confirmLabel="Poista muistiinpano"
          cancelLabel="Peruuta"
          variant="danger"
          onConfirm={handleConfirmDelete}
        />
      </>
    );
  }

  const timestampLabel = formatNoteTimestamp(note.createdAt, note.updatedAt);

  return (
    <>
      <Card variant="outline">
        <CardHeader>
          <Stack direction="row" justify="between" align="start" gap={3} wrap>
            <Stack gap={1}>
              <Stack direction="row" align="center" gap={2} wrap>
                <CardTitle>{note.title?.trim() || "Kuulopuhe"}</CardTitle>
                <Badge variant="outline" icon="player-character">
                  {note.characterRemovedFromPlay
                    ? `${note.authorSignature} (arkistoitu)`
                    : note.authorSignature}
                </Badge>
                {note.episodeSlug && note.episodeTitle && (
                  <Link href={`/episodes/${note.episodeSlug}`}>
                    <Badge variant="ghost">{note.episodeTitle}</Badge>
                  </Link>
                )}
              </Stack>
              {timestampLabel && <Text variant="timestamp">{timestampLabel}</Text>}
            </Stack>

            {(note.canEdit || note.canDelete) && (
              <Stack direction="row" align="center" gap={2} wrap>
                {note.canEdit && (
                  <ToolButton onClick={() => setIsEditing(true)}>Muokkaa</ToolButton>
                )}
                {note.canDelete && (
                  <ToolButton onClick={() => setConfirmDeleteOpen(true)}>
                    {isModerationDelete ? "Poista (PJ)" : "Poista"}
                  </ToolButton>
                )}
              </Stack>
            )}
          </Stack>
        </CardHeader>
        <CardContent variant="rule">
          <MarkdownRenderer>{note.content}</MarkdownRenderer>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={confirmDeleteOpen}
        onOpenChange={setConfirmDeleteOpen}
        title={isModerationDelete ? "Poista pelaajan muistiinpano?" : "Poista muistiinpano?"}
        description={
          isModerationDelete
            ? `Olet poistamassa pelinjohtajana merkinnän (allekirjoitus: ${note.authorSignature}). Tätä toimintoa ei voi peruuttaa.`
            : "Muistiinpano poistetaan pysyvästi. Tätä toimintoa ei voi peruuttaa."
        }
        confirmLabel="Poista muistiinpano"
        cancelLabel="Peruuta"
        variant="danger"
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}

// ---------------------------------------------------------------------------
// GM Name Management Panel (sidebar)
// ---------------------------------------------------------------------------
function GmSaintNameCard({ saint }: { saint: SaintSummary }) {
  const updateSaint = useUpdateSaint(saint.rollCode);
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(saint.gmName ?? "");

  const handleOpenEdit = () => {
    setDraftName(saint.gmName ?? "");
    setEditing(true);
  };

  const handleSave = () => {
    const trimmed = draftName.trim();
    updateSaint.mutate(trimmed ? trimmed : null, {
      onSuccess: () => {
        setEditing(false);
        requestToast({ message: "Pyhimyksen nimi päivitetty.", variant: "success" });
      },
      onError: (err) => {
        requestToast({
          message: err instanceof Error ? err.message : "Nimen tallennus epäonnistui.",
          variant: "error",
        });
      },
    });
  };

  return (
    <Card variant="outline">
      <CardHeader>
        <CardTitle>Pelinjohtajan hallinta</CardTitle>
      </CardHeader>
      <CardContent variant="dense">
        <Stack gap={3}>
          <div>
            <Text variant="caption">Tallennettu nimi</Text>
            <Text variant="bold">{saint.gmName?.trim() || "Ei asetettu"}</Text>
          </div>

          <div>
            <Text variant="caption">Näkyvyys pelaajille</Text>
            <Stack direction="row" align="center" gap={2} wrap className="mt-1">
              <Badge variant={saint.isRevealed ? "highlight" : "ghost"}>
                {saint.isRevealed
                  ? `Paljastettu: ${saint.displayName}`
                  : "Piilotettu: [TUNTEMATON]"}
              </Badge>
            </Stack>
          </div>

          <Text variant="caption">
            Nimi paljastuu pelaajille automaattisesti, kun jaksossa on kirjattu tulos{" "}
            {saint.rollCode} ja jakson ensimmäisen pelikerran kertaus on julkaistu.
          </Text>

          {editing ? (
            <Stack gap={2}>
              <Input
                label="Pyhimyksen nimi"
                placeholder="Jätä tyhjäksi poistaaksesi nimen"
                size="compact"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSave();
                  if (e.key === "Escape") setEditing(false);
                }}
              />
              <Stack direction="row" gap={2} wrap>
                <Button
                  size="compact"
                  onClick={handleSave}
                  loading={updateSaint.isPending}
                  loadingMessage="Tallennetaan..."
                >
                  Tallenna
                </Button>
                <Button
                  size="compact"
                  variant="outline"
                  onClick={() => setEditing(false)}
                  disabled={updateSaint.isPending}
                >
                  Peruuta
                </Button>
              </Stack>
            </Stack>
          ) : (
            <div>
              <Button size="compact" variant="outline" onClick={handleOpenEdit}>
                {saint.gmName ? "Muokkaa nimeä" : "Aseta nimi"}
              </Button>
            </div>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Detail Page — /world/pyhimykset/:rollCode
// ---------------------------------------------------------------------------
export function SaintDetail({ basePath }: { basePath: string }) {
  const { rollCode } = useParams<{ rollCode: string }>();
  const normalizedRollCode = rollCode ? decodeURIComponent(rollCode).trim().toUpperCase() : "";
  const { user, isLoggedIn } = useAuth();
  const isGm = user?.role === "gm";
  const viewerKey = user ? `${user.id}:${user.role}` : "anon";

  const { data, isLoading, isError } = useSaint(normalizedRollCode, viewerKey);
  const { data: signingOptions } = useSaintSigningOptions(isLoggedIn, viewerKey);
  const createMutation = useCreateSaintNote(normalizedRollCode);

  const [creatingForRoll, setCreatingForRoll] = useState<string | null>(null);
  const isCreating = creatingForRoll === normalizedRollCode;
  const openCreateForm = () => setCreatingForRoll(normalizedRollCode);
  const closeCreateForm = () => setCreatingForRoll(null);

  const characters = signingOptions?.characters ?? [];
  const episodes = signingOptions?.episodes ?? [];
  const canAuthorNote = isLoggedIn && (isGm || characters.length > 0);

  if (isLoading) {
    return (
      <PageBody>
        <LoadingState message="Ladataan pyhimyksen tietoja..." />
      </PageBody>
    );
  }

  if (isError || !data) {
    return (
      <PageBody>
        <EmptyState
          title="Pyhimystä ei löytynyt"
          description="Pyhimystunnistetta ei ole olemassa tai sitä ei ole vielä kohdattu."
          action={
            <RouterLink to={`${basePath}/pyhimykset`} className="no-underline">
              <Button variant="outline">Palaa Pyhimykset-arkistoon</Button>
            </RouterLink>
          }
        />
      </PageBody>
    );
  }

  const { saint, notes, notesVisible } = data;
  const codeLabel = getSaintCodeLabel(saint);

  const handleCreate = (payload: {
    characterId: number | null;
    customSignature: string | null;
    episodeId: number | null;
    title: string | null;
    content: string;
  }) => {
    createMutation.mutate(payload, {
      onSuccess: () => {
        closeCreateForm();
        requestToast({ message: "Kuulopuhe lisätty arkistoon.", variant: "success" });
      },
      onError: (err) => {
        requestToast({
          message: err instanceof Error ? err.message : "Tallennus epäonnistui.",
          variant: "error",
        });
      },
    });
  };

  return (
    <>
      <HeadingLevelProvider>
        <Hero title={saint.displayName} description={codeLabel}>
          <Stack direction="row" align="center" gap={3} className="mt-4" wrap>
            <div style={royalPurpleScope}>
              <DiceIcon
                faces={12}
                value={saint.rollCode}
                size="lg"
                active={saint.isRevealed}
                hideValue={false}
                aria-label={`${codeLabel}: ${saint.displayName}`}
              />
            </div>
            {isGm && !saint.isRevealed && saint.gmName && (
              <Badge variant="ghost" icon="lock">
                {`PJ-luonnos: ${saint.gmName}`}
              </Badge>
            )}
          </Stack>
        </Hero>
      </HeadingLevelProvider>

      <PageBody className="grid grid-cols-1 desktop:grid-cols-[2fr_1fr] gap-8">
        <Breadcrumb
          className="col-span-full mb-2"
          items={[
            { label: "Maailma", to: basePath || "/world" },
            { label: "Pyhimykset", to: `${basePath}/pyhimykset` },
            { label: `${saint.rollCode} · ${saint.displayName}` },
          ]}
        />

        {/* Main column: Rumors & player notes */}
        <HeadingLevelProvider>
          <Stack gap={6} className="animate-in fade-in duration-500">
            <Stack direction="row" justify="between" align="center" gap={3} wrap>
              <Heading>Kuulopuheet ja havainnot</Heading>
              {canAuthorNote && !isCreating && (
                <Button onClick={openCreateForm}>
                  <Icon name="plus" size={16} />
                  Lisää muistiinpano
                </Button>
              )}
            </Stack>

            {!notesVisible ? (
              <NoticePanel variant="info" title="Vain kirjautuneille pelaajille">
                <Stack gap={2}>
                  <Text variant="small">
                    Pelaajien kirjaamat kuulopuheet ja muistiinpanot näkyvät vain kirjautuneille
                    pelaajille.
                  </Text>
                  <div>
                    <Link href="/kirjaudu">Kirjaudu sisään</Link>
                  </div>
                </Stack>
              </NoticePanel>
            ) : (
              <>
                {!canAuthorNote && (
                  <NoticePanel variant="info" title="Hahmo vaaditaan allekirjoitukseen">
                    <Text variant="small">
                      Tarvitset vähintään yhden hahmon allekirjoittaaksesi muistiinpanoja. Luo hahmo{" "}
                      <Link href="/generator">Hahmopajassa</Link>.
                    </Text>
                  </NoticePanel>
                )}

                {canAuthorNote && isCreating && (
                  <SaintNoteForm
                    mode="create"
                    isGm={isGm}
                    characters={characters}
                    episodes={episodes}
                    isSubmitting={createMutation.isPending}
                    submitLabel="Tallenna kuulopuhe"
                    onSubmit={handleCreate}
                    onCancel={closeCreateForm}
                  />
                )}

                {notes.length === 0 ? (
                  !isCreating ? (
                    <EmptyState
                      title="Ei vielä kuulopuheita"
                      description={
                        saint.isRevealed
                          ? "Kukaan ei ole vielä kirjannut havaintoja tästä pyhimyksestä."
                          : "Tätä vaaratasoa ei ole vielä vahvistetusti kohdattu — voit silti kirjata ylös huhuja ja teorioita."
                      }
                      action={
                        canAuthorNote ? (
                          <Button onClick={openCreateForm}>
                            <Icon name="plus" size={16} />
                            Kirjaa ensimmäinen kuulopuhe
                          </Button>
                        ) : undefined
                      }
                    />
                  ) : null
                ) : (
                  <HeadingLevelProvider>
                    <Stack gap={4}>
                      {notes.map((note) => (
                        <SaintNoteCard
                          key={note.id}
                          rollCode={saint.rollCode}
                          note={note}
                          isGm={isGm}
                          characters={characters}
                          episodes={episodes}
                        />
                      ))}
                    </Stack>
                  </HeadingLevelProvider>
                )}
              </>
            )}
          </Stack>
        </HeadingLevelProvider>

        {/* Sidebar: Episode appearances + GM name management */}
        <PageAside sticky>
          <Stack gap={4}>
            <Card variant="outline">
              <CardHeader>
                <CardTitle>Havainnot jaksoissa</CardTitle>
              </CardHeader>
              <CardContent variant="dense">
                {saint.appearances.length === 0 ? (
                  <Text variant="muted">Ei vahvistettuja havaintoja jaksoissa.</Text>
                ) : (
                  <Stack gap={2}>
                    {saint.appearances.map((ep) => (
                      <Stack
                        key={ep.episodeId}
                        direction="row"
                        align="center"
                        justify="between"
                        gap={2}
                        wrap
                      >
                        <Link href={`/episodes/${ep.slug}`}>
                          {`#${String(ep.order).padStart(2, "0")} ${ep.title}`}
                        </Link>
                        {!ep.isPublished && <Badge variant="ghost">Luonnos</Badge>}
                      </Stack>
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>

            {isGm && <GmSaintNameCard key={saint.rollCode} saint={saint} />}
          </Stack>
        </PageAside>
      </PageBody>
    </>
  );
}
