import { useAuth } from "@repo/auth/use-auth";
import { AnchorSelector, getAnchorById } from "@repo/ui";
import { AspectTag } from "@repo/ui/components/AspectTag";
import { AttributeCard, getScoreBonusFromValue } from "@repo/ui/components/AttributeCard";
import { Badge } from "@repo/ui/components/Badge";
import { Breadcrumb } from "@repo/ui/components/Breadcrumb";
import { Button } from "@repo/ui/components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/components/Card";
import { CardStack } from "@repo/ui/components/CardStack";
import { DiceIcon } from "@repo/ui/components/DiceIcon";
import { Heading, HeadingLevelProvider } from "@repo/ui/components/Heading";
import { Hero } from "@repo/ui/components/Hero";
import { Icon } from "@repo/ui/components/Icon";
import { Input } from "@repo/ui/components/Input";
import { Stack } from "@repo/ui/components/Layout";
import { Link } from "@repo/ui/components/Link";
import { LoadingState } from "@repo/ui/components/LoadingState";
import { MfeNotFoundRedirect } from "@repo/ui/components/MfeNotFoundRedirect";
import { NoticePanel } from "@repo/ui/components/NoticePanel";
import { ObscuredWrapper } from "@repo/ui/components/ObscuredWrapper";
import { Page, PageBody } from "@repo/ui/components/Page";
import { RadioGroup, RadioGroupItem } from "@repo/ui/components/RadioGroup";
import { SkeletonCard } from "@repo/ui/components/Skeleton";
import { SkillMasonry } from "@repo/ui/components/SkillMasonry";
import { Text } from "@repo/ui/components/Text";
import { TextArea } from "@repo/ui/components/TextArea";
import { requestToast } from "@repo/ui/components/Toast";
import { TopNav, TopNavLink, TopNavList } from "@repo/ui/components/TopNav";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useMatch,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  type CharacterListItem,
  downloadCharactersMarkdown,
  isCharacterRemovedFromPlay,
  isReservedRebellionSkillName,
  useCharacters,
  useClaimedAnchorIds,
  useCreateCharacter,
  useLinkCharacterEpisode,
} from "./api/characters";
import { useActiveEpisodes, useEpisodeSkills } from "./api/episodes";
import { CharacterSheet, NicknamesSection } from "./CharacterSheet";
import { MemorialWall } from "./MemorialWall";
import { MonkPowersAdmin } from "./MonkPowersAdmin";
import { suggestNames } from "./name-generator";
import { SessionPrepView } from "./SessionPrepView";

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false } },
});

const TAIDOT_COUNTS: Record<string, number> = {
  Sotilas: 2,
  Ekspertti: 3,
};

const SEX_OPTIONS = [
  { value: "male", label: "Mies" },
  { value: "female", label: "Nainen" },
  { value: "non-binary", label: "Ei-binäärinen" },
  { value: "none", label: "Ei määritelty" },
];

function GeneratorForm({
  basePath,
  existingCharacterNames = [],
  isAnchorEligible = false,
  userAnchorId = null,
}: {
  basePath: string;
  existingCharacterNames?: string[];
  isAnchorEligible?: boolean;
  userAnchorId?: string | null;
}) {
  const { mutate: createCharacter, isPending, isSuccess, reset } = useCreateCharacter();
  const navigate = useNavigate();

  const { data: claimedAnchorIds = [] } = useClaimedAnchorIds();
  const [selectedAnchorId, setSelectedAnchorId] = useState<string | null>(null);
  const effectiveAnchorId = userAnchorId ?? selectedAnchorId;
  const anchorFilled = !isAnchorEligible || effectiveAnchorId !== null;

  const [characterName, setCharacterName] = useState("");
  const [nicknames, setNicknames] = useState<string[]>([]);
  const [archetype, setArchetype] = useState<string | null>(null);
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<number | null>(null);
  const [sex, setSex] = useState("none");
  const [motivation, setMotivation] = useState("");
  const [notes, setNotes] = useState("");
  const [initialPrivateNote, setInitialPrivateNote] = useState("");
  const [suggestedNamesList, setSuggestedNamesList] = useState<string[]>([]);

  const taidotCount = archetype ? TAIDOT_COUNTS[archetype] : 0;
  const [selectedTaidot, setSelectedTaidot] = useState<Array<string | null>>(
    Array(TAIDOT_COUNTS.soldier).fill(null),
  );
  const [customSkillText, setCustomSkillText] = useState("");

  const handleArchetypeChange = (a: string) => {
    setArchetype(a);
    setSelectedTaidot(Array(TAIDOT_COUNTS[a]).fill(null));
    setCustomSkillText("");
  };

  const [fysiikka, setFysiikka] = useState(0);
  const [nopeus, setNopeus] = useState(0);
  const [ymmarrys, setYmmarrys] = useState(0);
  const [persoona, setPersoona] = useState(0);
  const [nakemys, setNakemys] = useState(0);
  const [napparyys, setNapparyys] = useState(0);

  const kehoScore = 8 + getScoreBonusFromValue(fysiikka) + getScoreBonusFromValue(nopeus);
  const mieliScore = 8 + getScoreBonusFromValue(ymmarrys) + getScoreBonusFromValue(persoona);
  const teraScore = 8 + getScoreBonusFromValue(nakemys) + getScoreBonusFromValue(napparyys);

  const totalDiceAssigned = fysiikka + nopeus + ymmarrys + persoona + nakemys + napparyys;
  const diceRemaining = 2 - totalDiceAssigned;

  const handleAssignDie = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    current: number,
  ) => {
    if (diceRemaining > 0) setter(current + 1);
  };
  const handleRemoveDie = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    current: number,
  ) => {
    if (current > 0) setter(current - 1);
  };

  const { data: activeEpisodes, isLoading: isEpisodesLoading } = useActiveEpisodes();
  const { data: episodeSkills, isLoading: isSkillsLoading } = useEpisodeSkills(
    selectedEpisodeId ?? undefined,
  );

  const handleTaidotSelect = (slotIndex: number, value: string | null) => {
    setSelectedTaidot((prev) => {
      const next = [...prev];
      next[slotIndex] = value;
      return next;
    });
    if (value !== "custom") setCustomSkillText("");
  };

  const hasCustomSlot = selectedTaidot.includes("custom");
  const isCustomReserved = hasCustomSlot && isReservedRebellionSkillName(customSkillText);

  const buildSkills = () =>
    selectedTaidot
      .filter((s): s is string => s !== null)
      .map((s) => ({
        name: s === "custom" ? customSkillText.trim() : s,
        isCustom: s === "custom",
      }));

  const taidotFilled =
    selectedTaidot.every((s) => s !== null) &&
    (!hasCustomSlot || (customSkillText.trim() !== "" && !isCustomReserved));

  // ── Step progression gates ──
  // New order: Episode → Archetype → Sex → Name → Attributes → Skills
  const episodeSelected = selectedEpisodeId !== null;
  const archetypeSelected = archetype !== null;
  const sexStepReached = archetypeSelected; // sex is optional, reaching it is enough
  const nameEntered = characterName.trim() !== "";
  const diceAssigned = diceRemaining === 0;
  const skillsFilled = taidotFilled && archetypeSelected && anchorFilled;

  // Collect existing character names for exclusion from suggestions
  // (passed in from parent which has the characters query)

  const handleSuggestNames = () => {
    const excluded = [...existingCharacterNames, ...suggestedNamesList, characterName].filter(
      Boolean,
    );
    const suggestions = suggestNames(sex, 5, excluded);
    setSuggestedNamesList(suggestions);
  };

  const canSubmit =
    characterName.trim() !== "" &&
    diceRemaining === 0 &&
    selectedEpisodeId !== null &&
    archetypeSelected &&
    taidotFilled &&
    anchorFilled;

  const handleSave = () => {
    if (!canSubmit || !selectedEpisodeId || !archetype) return;
    createCharacter({
      name: characterName,
      nicknames: nicknames.length > 0 ? nicknames : undefined,
      archetype,
      episodeId: selectedEpisodeId,
      sex: sex || undefined,
      motivation: motivation || undefined,
      notes: notes || undefined,
      initialPrivateNote: initialPrivateNote.trim() || undefined,
      keho: kehoScore,
      mieli: mieliScore,
      tera: teraScore,
      sisuDice: Array.from({ length: 3 }, (_, i) => ({
        id: `sisu-${i}`,
        faces: archetype === "Sotilas" ? 8 : 6,
      })),
      skills: buildSkills(),
      fysiikka,
      nopeus,
      ymmarrys,
      persoona,
      nakemys,
      napparyys,
      anchorId: effectiveAnchorId ?? undefined,
    });
  };

  const handleReset = () => {
    reset();
    setCharacterName("");
    setArchetype(null);
    setSelectedEpisodeId(null);
    setSex("none");
    setMotivation("");
    setNotes("");
    setInitialPrivateNote("");
    setSelectedTaidot(Array(TAIDOT_COUNTS.Sotilas).fill(null));
    setCustomSkillText("");
    setSelectedAnchorId(null);
    setFysiikka(0);
    setNopeus(0);
    setYmmarrys(0);
    setPersoona(0);
    setNakemys(0);
    setNapparyys(0);
  };

  if (isSuccess) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <NoticePanel
          variant="success"
          title="Hahmo luotu onnistuneesti!"
          actions={
            <>
              <Button onClick={() => navigate("../list")}>Palaa listaan</Button>
              <Button variant="outline" onClick={handleReset}>
                Tee uusi hahmo
              </Button>
            </>
          }
        >
          <p className="text-lg">Hahmosi tallennettiin tietokantaan.</p>
        </NoticePanel>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <HeadingLevelProvider>
        <Hero title="Uusi Hahmo" />
        <HeadingLevelProvider>
          <PageBody className="flex flex-col gap-8">
            <Breadcrumb
              className="mb-2"
              items={[{ label: "Hahmot", to: `${basePath}/list` }, { label: "Uusi Hahmo" }]}
            />
            {/* ── Step 1: Episode ── */}
            <div className="space-y-4">
              <div className="border-b-2 border-[var(--theme-border-medium)] pb-2">
                <Heading>Jakso</Heading>
              </div>
              {isEpisodesLoading ? (
                <LoadingState message="Ladataan jaksoja..." />
              ) : activeEpisodes && activeEpisodes.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {activeEpisodes.map((ep) => (
                    <Button
                      key={ep.id}
                      variant={selectedEpisodeId === ep.id ? "solid" : "outline"}
                      onClick={() => {
                        setSelectedEpisodeId(ep.id);
                        setSelectedTaidot(Array(taidotCount || TAIDOT_COUNTS.Sotilas).fill(null));
                        setCustomSkillText("");
                      }}
                    >
                      #{ep.order}: {ep.title}
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="text-text-muted text-sm">Ei aktiivisia jaksoja saatavilla.</p>
              )}
            </div>

            {/* ── Step 2: Archetype ── */}
            <ObscuredWrapper revealed={episodeSelected}>
              <RadioGroup
                name="archetype"
                label="Arkkityyppi"
                value={archetype ?? undefined}
                onValueChange={(v) => handleArchetypeChange(v)}
              >
                <RadioGroupItem
                  value="Munkki"
                  label="Munkki"
                  description="Sisu: 3n4, Taidot: 2"
                  obscured
                />
                <RadioGroupItem
                  value="Ekspertti"
                  label="Ekspertti"
                  description="Sisu: 3n6, Taidot: 3"
                />
                <RadioGroupItem
                  value="Sotilas"
                  label="Sotilas"
                  description="Sisu: 3n8, Taidot: 2"
                />
              </RadioGroup>
            </ObscuredWrapper>

            {/* ── Step 3: Sex ── */}
            <ObscuredWrapper revealed={archetypeSelected}>
              <RadioGroup
                name="sex"
                label="Sukupuoli"
                orientation="horizontal"
                value={sex || undefined}
                onValueChange={(v) => {
                  setSex(v);
                  setSuggestedNamesList([]); // Reset suggestions when sex changes
                }}
              >
                {SEX_OPTIONS.map((opt) => (
                  <RadioGroupItem key={opt.value} value={opt.value} label={opt.label} />
                ))}
              </RadioGroup>
            </ObscuredWrapper>

            {/* ── Step 4: Name & Nicknames ── */}
            <ObscuredWrapper revealed={sexStepReached}>
              <div className="space-y-4">
                <Input
                  label="Hahmon Nimi"
                  placeholder="Syötä nimi tai käytä ehdotuksia..."
                  value={characterName}
                  onChange={(e) => setCharacterName(e.target.value)}
                />

                {/* ── Name Suggestions ── */}
                <div className="space-y-3">
                  <Button variant="outline" size="sm" onClick={handleSuggestNames}>
                    {suggestedNamesList.length > 0 ? "Ehdota uudelleen" : "Ehdota nimiä"}
                  </Button>

                  {suggestedNamesList.length > 0 && (
                    <div className="flex flex-wrap gap-2 animate-in fade-in duration-300">
                      {suggestedNamesList.map((name) => (
                        <AspectTag
                          key={name}
                          text={name}
                          variant="name"
                          onSelect={() => {
                            setCharacterName(name);
                            setSuggestedNamesList([]);
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {nameEntered && (
                  <NicknamesSection nicknames={nicknames} canEdit={true} onUpdate={setNicknames} />
                )}
              </div>
            </ObscuredWrapper>

            {/* ── Step 5: Attributes ── */}
            <ObscuredWrapper revealed={sexStepReached}>
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <Heading>Ominaisuudet (Kestot)</Heading>
                  <div className="flex items-center gap-2 text-text-muted font-mono">
                    <span>Noppia jäljellä:</span>
                    <div className="flex gap-1.5">
                      {[
                        "die-rem-1",
                        "die-rem-2",
                        "die-rem-3",
                        "die-rem-4",
                        "die-rem-5",
                        "die-rem-6",
                      ]
                        .slice(0, diceRemaining)
                        .map((dieKey) => (
                          <DiceIcon key={dieKey} faces={4} size="sm" />
                        ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 tablet:grid-cols-3 gap-6">
                  <AttributeCard
                    label="Keho"
                    score={kehoScore}
                    subAttributes={[
                      {
                        name: "Fysiikka",
                        label: "Fysiikka",
                        value: fysiikka,
                        onAdd: () => handleAssignDie(setFysiikka, fysiikka),
                        onRemove: () => handleRemoveDie(setFysiikka, fysiikka),
                        canAdd: diceRemaining > 0,
                        canRemove: fysiikka > 0,
                      },
                      {
                        name: "Nopeus",
                        label: "Nopeus",
                        value: nopeus,
                        onAdd: () => handleAssignDie(setNopeus, nopeus),
                        onRemove: () => handleRemoveDie(setNopeus, nopeus),
                        canAdd: diceRemaining > 0,
                        canRemove: nopeus > 0,
                      },
                    ]}
                  />
                  <AttributeCard
                    label="Mieli"
                    score={mieliScore}
                    subAttributes={[
                      {
                        name: "Ymmärrys",
                        label: "Ymmärrys",
                        value: ymmarrys,
                        onAdd: () => handleAssignDie(setYmmarrys, ymmarrys),
                        onRemove: () => handleRemoveDie(setYmmarrys, ymmarrys),
                        canAdd: diceRemaining > 0,
                        canRemove: ymmarrys > 0,
                      },
                      {
                        name: "Persoona",
                        label: "Persoona",
                        value: persoona,
                        onAdd: () => handleAssignDie(setPersoona, persoona),
                        onRemove: () => handleRemoveDie(setPersoona, persoona),
                        canAdd: diceRemaining > 0,
                        canRemove: persoona > 0,
                      },
                    ]}
                  />
                  <AttributeCard
                    label="Terä"
                    score={teraScore}
                    subAttributes={[
                      {
                        name: "Näkemys",
                        label: "Näkemys",
                        value: nakemys,
                        onAdd: () => handleAssignDie(setNakemys, nakemys),
                        onRemove: () => handleRemoveDie(setNakemys, nakemys),
                        canAdd: diceRemaining > 0,
                        canRemove: nakemys > 0,
                      },
                      {
                        name: "Näppäryys",
                        label: "Näppäryys",
                        value: napparyys,
                        onAdd: () => handleAssignDie(setNapparyys, napparyys),
                        onRemove: () => handleRemoveDie(setNapparyys, napparyys),
                        canAdd: diceRemaining > 0,
                        canRemove: napparyys > 0,
                      },
                    ]}
                  />
                </div>
              </div>
            </ObscuredWrapper>

            {/* ── Step 6: Taidot ja Ankkuri ── */}
            <ObscuredWrapper revealed={diceAssigned}>
              <div className="space-y-4">
                <div className="border-b-2 border-[var(--theme-border-medium)] pb-2">
                  <Heading>
                    {isAnchorEligible
                      ? `Taidot (${taidotCount} kpl) ja Ankkuri`
                      : `Taidot (${taidotCount} valittava)`}
                  </Heading>
                </div>
                {!selectedEpisodeId ? (
                  <p className="text-text-muted text-sm">
                    Valitse ensin jakso nähdäksesi saatavilla olevat taidot.
                  </p>
                ) : isSkillsLoading ? (
                  <LoadingState message="Ladataan taitoja..." />
                ) : (
                  <div className="space-y-4">
                    {["luonti-taito-1", "luonti-taito-2", "luonti-taito-3"]
                      .slice(0, taidotCount)
                      .map((slotId, slotIndex) => {
                        const slotValue = selectedTaidot[slotIndex];
                        const isCustomSlot = slotValue === "custom";
                        return (
                          <Card key={slotId} variant="outline">
                            <CardHeader>
                              <CardTitle>Taito {slotIndex + 1}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <SkillMasonry
                                sort="optimal"
                                skills={
                                  episodeSkills?.map((skill) => ({
                                    id: skill.id,
                                    name: skill.name,
                                    disabled: selectedTaidot.some(
                                      (s, i) => i !== slotIndex && s === skill.name,
                                    ),
                                    selected: slotValue === skill.name,
                                  })) ?? []
                                }
                                onSkillClick={(skill) =>
                                  handleTaidotSelect(
                                    slotIndex,
                                    slotValue === skill.name ? null : skill.name,
                                  )
                                }
                                showCustomButton={!hasCustomSlot || isCustomSlot}
                                isCustomSelected={isCustomSlot}
                                onCustomClick={() =>
                                  handleTaidotSelect(slotIndex, isCustomSlot ? null : "custom")
                                }
                              />
                              {isCustomSlot && (
                                <div className="mt-3">
                                  <Input
                                    label="Kirjoita oma taito"
                                    placeholder="Esim. Hakkerointi"
                                    value={customSkillText}
                                    onChange={(e) => setCustomSkillText(e.target.value)}
                                  />
                                  {isCustomReserved ? (
                                    <p className="text-xs text-[var(--theme-primary)] mt-1">
                                      Tämä on erikoistaito, jota ei voi valita uutta hahmoa
                                      luodessa.
                                    </p>
                                  ) : (
                                    <p className="text-xs text-text-muted mt-1">
                                      GM tarkastaa omat taidot.
                                    </p>
                                  )}
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        );
                      })}

                    {/* ── Sister Slot: Ankkuri (kun kelpoinen) ── */}
                    {isAnchorEligible && (
                      <Card variant="outline" theme="inverted">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div>
                              <CardTitle>Pelaajan Ankkuri</CardTitle>
                              <p className="text-xs text-text-muted mt-0.5">
                                {userAnchorId
                                  ? "Pelaajakohtainen erikoistaito – lukittu ja voimassa kaikilla hahmoillasi"
                                  : "Pysyvä pelaajakohtainen valinta – sitoutuu tiliisi ja vaikuttaa kaikkiin hahmoihisi"}
                              </p>
                            </div>
                            {userAnchorId ? (
                              <Badge variant="solid" className="text-2xs py-0 px-2">
                                Pysyvä (Lukittu)
                              </Badge>
                            ) : selectedAnchorId ? (
                              <Badge variant="solid" className="text-2xs py-0 px-2">
                                Valittu
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-2xs py-0 px-2">
                                Valitse 1
                              </Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <AnchorSelector
                            theme="inverted"
                            claimedAnchorIds={claimedAnchorIds}
                            lockedAnchorId={userAnchorId}
                            selectedAnchorId={selectedAnchorId}
                            onSelectAnchor={setSelectedAnchorId}
                          />
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}
              </div>
            </ObscuredWrapper>

            {/* ── Step 7: Motivation (optional) ── */}
            <ObscuredWrapper revealed={skillsFilled}>
              <div className="space-y-2">
                <div className="border-b-2 border-[var(--theme-border-medium)] pb-2">
                  <Heading>Motivaatio (valinnainen)</Heading>
                </div>
                <TextArea
                  className="h-20"
                  placeholder="Mikä ajaa hahmoasi eteenpäin?"
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                />
              </div>
            </ObscuredWrapper>

            {/* ── Step 8: Public Description (optional) ── */}
            <ObscuredWrapper revealed={skillsFilled}>
              <Stack gap={2}>
                <div className="border-b-2 border-[var(--theme-border-medium)] pb-2">
                  <Heading>Julkinen kuvaus (valinnainen)</Heading>
                </div>
                <Text variant="muted">
                  Näkyy hahmosivulla kaikille pelaajille (esim. ulkonäkö, tunnettu maine tai
                  tausta).
                </Text>
                <TextArea
                  className="h-20"
                  placeholder="Miltä hahmosi näyttää tai mitä muut hänestä tietävät?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </Stack>
            </ObscuredWrapper>

            {/* ── Step 9: Initial Private Note (optional) ── */}
            <ObscuredWrapper revealed={skillsFilled}>
              <Stack gap={2}>
                <div className="border-b-2 border-[var(--theme-border-medium)] pb-2">
                  <Stack direction="row" align="center" gap={2}>
                    <Icon name="lock" size={16} />
                    <Heading>Yksityinen aloitusmuistiinpano (valinnainen)</Heading>
                  </Stack>
                </div>
                <Text variant="muted">
                  Näkyy vain sinulle ja pelinjohtajalle. Muut pelaajat eivät näe yksityisiä
                  muistiinpanoja, ja voit lisätä niitä myöhemmin lisää hahmosivulla.
                </Text>
                <TextArea
                  className="h-24"
                  placeholder="Salaisuudet, epäilykset tai hahmosi omat muistiinpanot..."
                  value={initialPrivateNote}
                  onChange={(e) => setInitialPrivateNote(e.target.value)}
                />
              </Stack>
            </ObscuredWrapper>

            <ObscuredWrapper revealed={skillsFilled}>
              <Button size="lg" onClick={handleSave} loading={isPending} disabled={!canSubmit}>
                {isPending ? "Tallennetaan..." : "Tallenna Hahmo"}
              </Button>
            </ObscuredWrapper>
          </PageBody>
        </HeadingLevelProvider>
      </HeadingLevelProvider>
    </div>
  );
}

function CharacterSheetRoute({ basePath }: { basePath: string }) {
  const { id } = useParams();
  const navigate = useNavigate();
  if (!id) return <div>Virheellinen id</div>;
  return (
    <CharacterSheet
      characterId={Number(id)}
      basePath={basePath}
      onBack={() => navigate("../list")}
    />
  );
}

function PrepRoute({ basePath }: { basePath: string }) {
  const { episodeId } = useParams();
  if (!episodeId || Number.isNaN(Number(episodeId))) return <div>Virheellinen jakso</div>;
  return <SessionPrepView episodeId={Number(episodeId)} basePath={basePath} />;
}

function InnerApp() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const linkCharacterEpisode = useLinkCharacterEpisode();
  const [isExportingMarkdown, setIsExportingMarkdown] = useState(false);

  const handleExportCharactersMarkdown = async () => {
    setIsExportingMarkdown(true);
    try {
      await downloadCharactersMarkdown();
    } catch {
      requestToast({
        message: "Hahmojen Markdown-lataus epäonnistui.",
        variant: "error",
      });
    } finally {
      setIsExportingMarkdown(false);
    }
  };

  const getBasePath = () => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return "";
    if (["list", "new", "character", "prep", "monk-powers", "muistoseina"].includes(segments[0]))
      return "";
    return `/${segments[0]}`;
  };

  const basePath = getBasePath();

  const characterMatchAbsolute = useMatch(`${basePath}/character/:id`);
  const characterMatchRelative = useMatch(`character/:id`);
  const activeCharId = (characterMatchAbsolute ?? characterMatchRelative)?.params?.id;

  const prepMatchAbsolute = useMatch(`${basePath}/prep/:episodeId`);
  const prepMatchRelative = useMatch(`prep/:episodeId`);
  const activePrepEpisodeId = (prepMatchAbsolute ?? prepMatchRelative)?.params?.episodeId;

  const { data: characters, isLoading, refetch: refetchCharacters } = useCharacters();

  // Refetch characters whenever the user navigates to the list or memorial page
  const isOnListPage =
    pathname.endsWith("/list") || pathname === basePath || pathname === `${basePath}/`;
  const isOnMemorialPage = pathname.endsWith("/muistoseina") || pathname.includes("/muistoseina/");
  const linkEpisodeIdRaw = new URLSearchParams(search).get("linkEpisodeId");
  const linkEpisodeId =
    linkEpisodeIdRaw && !Number.isNaN(Number(linkEpisodeIdRaw)) ? Number(linkEpisodeIdRaw) : null;
  useEffect(() => {
    if (isOnListPage || isOnMemorialPage) {
      refetchCharacters();
    }
  }, [isOnListPage, isOnMemorialPage, refetchCharacters]);

  // Group active characters by player/user for stacked presentation, and separate removed characters
  const { activeGroupedCharacters, removedCharacters } = useMemo(() => {
    if (!characters) {
      return {
        activeGroupedCharacters: [] as CharacterListItem[][],
        removedCharacters: [] as CharacterListItem[],
      };
    }
    const activeMap = new Map<number | string, CharacterListItem[]>();
    const removed: CharacterListItem[] = [];
    for (const char of characters) {
      if (isCharacterRemovedFromPlay(char)) {
        removed.push(char);
        continue;
      }
      const key = char.userId ?? `char-${char.id}`;
      const list = activeMap.get(key) ?? [];
      list.push(char);
      activeMap.set(key, list);
    }
    removed.sort((a, b) => {
      const aTime = a.removedFromPlayAt ? new Date(a.removedFromPlayAt).getTime() : 0;
      const bTime = b.removedFromPlayAt ? new Date(b.removedFromPlayAt).getTime() : 0;
      if (bTime !== aTime) return bTime - aTime;
      return b.id - a.id;
    });
    return {
      activeGroupedCharacters: Array.from(activeMap.values()),
      removedCharacters: removed,
    };
  }, [characters]);

  return (
    <Page theme={isOnMemorialPage ? "accent-dark" : undefined}>
      <TopNav>
        <TopNavList>
          <TopNavLink to={`${basePath}/list`}>Hahmoluettelo</TopNavLink>
          <TopNavLink to={`${basePath}/new`}>Uusi Hahmo</TopNavLink>
          <TopNavLink to={`${basePath}/muistoseina`}>Muistoseinä</TopNavLink>
          {activeCharId && (
            <TopNavLink to={`${basePath}/character/${activeCharId}`}>Hahmosivu</TopNavLink>
          )}
          {activePrepEpisodeId && (
            <TopNavLink to={`${basePath}/prep/${activePrepEpisodeId}`}>Valmistaudu</TopNavLink>
          )}
          {user?.role === "gm" && (
            <TopNavLink to={`${basePath}/monk-powers`}>Munkin voimat</TopNavLink>
          )}
        </TopNavList>
        <div className="animate-in fade-in duration-300">
          <Routes>
            <Route path="/" element={<Navigate to="list" replace />} />
            <Route
              path="list"
              element={
                <HeadingLevelProvider>
                  <Hero title="Hahmot" description="Hahmot" />
                  <PageBody className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-8 space-y-0">
                    <div className="col-span-full flex items-center justify-between gap-4 flex-wrap mb-2">
                      <Breadcrumb items={[{ label: "Hahmot" }]} />
                      {user?.role === "gm" && (
                        <Button
                          variant="outline"
                          size="compact"
                          loading={isExportingMarkdown}
                          loadingMessage="Ladataan..."
                          onClick={handleExportCharactersMarkdown}
                        >
                          <Icon name="download" size={14} />
                          Lataa Hahmot.md
                        </Button>
                      )}
                    </div>
                    {isLoading && (
                      <>
                        <SkeletonCard className="col-span-1" />
                        <SkeletonCard className="col-span-1" />
                        <SkeletonCard className="col-span-1" />
                      </>
                    )}
                    {!isLoading && characters?.length === 0 && (
                      <div className="col-span-full text-center py-12">
                        <p className="text-text-muted mb-4">Ei hahmoja vielä.</p>
                        <Button onClick={() => navigate(`${basePath}/new`)}>
                          Luo ensimmäinen hahmosi
                        </Button>
                      </div>
                    )}
                    {!isLoading &&
                      activeGroupedCharacters.map((playerChars) => {
                        const firstChar = playerChars[0];
                        const isOwnGroup = user && firstChar.userId === user.id;
                        const stackLabel = isOwnGroup
                          ? "Sinun hahmosi"
                          : firstChar.ownerName
                            ? `Pelaaja: ${firstChar.ownerName}`
                            : undefined;

                        const renderCard = (char: CharacterListItem) => {
                          const activeHarmit = (char.harmit ?? []).filter(
                            (h: { healed: boolean }) => !h.healed,
                          ).length;
                          const totalHarmit = (char.harmit ?? []).length;
                          const isRemovedFromPlay =
                            Boolean(char.removedFromPlayAt) || totalHarmit >= 5;
                          const archetypeLabel = char.archetype;
                          const isOwn = user && char.userId === user.id;
                          const episodes: { id: number; title: string; status: string }[] =
                            char.episodes ?? [];
                          const prepEpisode =
                            episodes.find((e: { status: string }) => e.status === "active") ??
                            episodes.find((e: { status: string }) => e.status === "planned");

                          return (
                            <Card
                              key={char.id}
                              variant="interactive"
                              onClick={() => navigate(`${basePath}/character/${char.id}`)}
                            >
                              <CardHeader>
                                <CardTitle>{char.name}</CardTitle>
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-secondary)]">
                                    {archetypeLabel}
                                  </p>
                                  {char.anchorId &&
                                    (() => {
                                      const anchor = getAnchorById(char.anchorId);
                                      return anchor ? (
                                        <AspectTag variant="anchor" text={anchor.name} readOnly />
                                      ) : null;
                                    })()}
                                </div>
                              </CardHeader>
                              <CardContent variant="dense">
                                <div className="flex flex-col gap-3 w-full">
                                  {episodes.length > 0 && (
                                    <p className="text-xs text-text-muted">
                                      Jakso:{" "}
                                      <span className="text-[var(--theme-text)] font-medium">
                                        {episodes.map((e: { title: string }) => e.title).join(", ")}
                                      </span>
                                    </p>
                                  )}
                                  <div className="flex justify-between items-center w-full text-sm">
                                    <span className="text-text-muted">
                                      Harmit:{" "}
                                      <span
                                        className={
                                          isRemovedFromPlay
                                            ? "font-bold text-[var(--theme-accent)]"
                                            : activeHarmit > 0
                                              ? "font-bold text-[var(--theme-primary)]"
                                              : "font-medium text-[var(--theme-text)]"
                                        }
                                      >
                                        {activeHarmit} / 5
                                      </span>
                                    </span>
                                    <span className="text-text-muted inline-flex items-center gap-1.5">
                                      Sisu:
                                      {(() => {
                                        const dice: Array<{ id: string; faces: number }> =
                                          char.sisuDice ?? [];
                                        const removed = new Set<string>(char.removedSisuIds ?? []);
                                        const activeByFaces = new Map<number, number>();
                                        for (const d of dice) {
                                          if (!removed.has(d.id)) {
                                            activeByFaces.set(
                                              d.faces,
                                              (activeByFaces.get(d.faces) ?? 0) + 1,
                                            );
                                          }
                                        }
                                        const sorted = [...activeByFaces.entries()].sort(
                                          ([a], [b]) => a - b,
                                        );
                                        if (sorted.length === 0)
                                          return (
                                            <span className="font-medium text-[var(--theme-text)]">
                                              0
                                            </span>
                                          );
                                        return sorted.map(([faces, count]) => (
                                          <span
                                            key={faces}
                                            className="inline-flex items-center gap-0.5"
                                          >
                                            <span className="font-medium text-[var(--theme-text)]">
                                              {count}×
                                            </span>
                                            <DiceIcon
                                              faces={faces as 4 | 6 | 8 | 10 | 12 | 20}
                                              size="sm"
                                            />
                                          </span>
                                        ));
                                      })()}
                                    </span>
                                  </div>
                                  {char.ownerName && (
                                    <p className="text-xs text-text-subtle border-t border-[var(--theme-border-soft)] pt-2 mt-1">
                                      Pelaaja: {char.ownerName}
                                      {isOwn && (
                                        <span className="ml-2 text-[length:var(--font-size-2xs)] font-black tracking-widest text-[var(--theme-secondary)] uppercase">
                                          sinun
                                        </span>
                                      )}
                                    </p>
                                  )}
                                  {isOwn && prepEpisode && (
                                    <div className="border-t border-[var(--theme-border-soft)] pt-2 mt-1">
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          navigate(`${basePath}/prep/${prepEpisode.id}`);
                                        }}
                                      >
                                        Valmistaudu
                                      </Button>
                                    </div>
                                  )}
                                  {isOwn &&
                                    linkEpisodeId &&
                                    !isRemovedFromPlay &&
                                    !episodes.some((e) => e.id === linkEpisodeId) && (
                                      <div className="border-t border-[var(--theme-border-soft)] pt-2 mt-1">
                                        <Button
                                          variant="solid"
                                          size="sm"
                                          disabled={linkCharacterEpisode.isPending}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            linkCharacterEpisode.mutate(
                                              { characterId: char.id, episodeId: linkEpisodeId },
                                              {
                                                onSuccess: () => {
                                                  navigate(`${basePath}/prep/${linkEpisodeId}`);
                                                },
                                              },
                                            );
                                          }}
                                        >
                                          Liitä jaksoon
                                        </Button>
                                      </div>
                                    )}
                                  {isRemovedFromPlay && (
                                    <p className="text-xs text-[var(--theme-accent)] border-t border-[var(--theme-border-soft)] pt-2 mt-1">
                                      Hahmo poistettu pelistä, eikä sitä voi liittää uuteen jaksoon.
                                    </p>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                          );
                        };

                        if (playerChars.length === 1) {
                          return renderCard(firstChar);
                        }

                        return (
                          <CardStack key={firstChar.userId ?? firstChar.id} label={stackLabel}>
                            {playerChars.map(renderCard)}
                          </CardStack>
                        );
                      })}
                    {!isLoading && removedCharacters.length > 0 && (
                      <>
                        <div className="col-span-full border-t border-[var(--theme-border-soft)] pt-8 mt-4 flex items-center justify-between gap-4 flex-wrap">
                          <Heading>Poistuneet hahmot</Heading>
                          <Link href={`${basePath}/muistoseina`}>Avaa Muistoseinä</Link>
                        </div>
                        {removedCharacters.map((char) => {
                          const isOwn = user && char.userId === user.id;
                          const removalEpisodeLabel =
                            char.removalEpisodeTitle ??
                            (char.removalEpisodeId
                              ? char.episodes?.find((ep) => ep.id === char.removalEpisodeId)?.title
                              : null) ??
                            null;
                          const epilogue = char.removalEpilogue?.trim() ?? "";

                          return (
                            <Card
                              key={char.id}
                              variant="interactive"
                              onClick={() => navigate(`${basePath}/character/${char.id}`)}
                            >
                              <CardHeader>
                                <CardTitle>{char.name}</CardTitle>
                                <div className="flex flex-wrap items-center gap-2">
                                  <Badge variant="outline">Kuollut / pois pelistä</Badge>
                                  <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-secondary)]">
                                    {char.archetype}
                                  </p>
                                </div>
                              </CardHeader>
                              <CardContent variant="dense">
                                <Stack gap={3} className="w-full">
                                  {removalEpisodeLabel && (
                                    <p className="text-xs text-text-muted">
                                      Poistumisjakso:{" "}
                                      <span className="text-[var(--theme-text)] font-medium">
                                        {removalEpisodeLabel}
                                      </span>
                                    </p>
                                  )}
                                  {epilogue && (
                                    <Text variant="muted" className="line-clamp-3">
                                      {epilogue}
                                    </Text>
                                  )}
                                  {char.ownerName && (
                                    <p className="text-xs text-text-subtle border-t border-[var(--theme-border-soft)] pt-2 mt-1">
                                      Pelaaja: {char.ownerName}
                                      {isOwn && (
                                        <span className="ml-2 text-[length:var(--font-size-2xs)] font-black tracking-widest text-[var(--theme-secondary)] uppercase">
                                          sinun
                                        </span>
                                      )}
                                    </p>
                                  )}
                                </Stack>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </>
                    )}
                  </PageBody>
                </HeadingLevelProvider>
              }
            />
            <Route
              path="muistoseina"
              element={
                <MemorialWall characters={characters} isLoading={isLoading} basePath={basePath} />
              }
            />
            <Route
              path="new"
              element={
                <GeneratorForm
                  basePath={basePath}
                  existingCharacterNames={(characters ?? []).map((c) => c.name)}
                  isAnchorEligible={
                    Boolean(user?.anchorId) ||
                    (characters ?? [])
                      .filter((c) => user && c.userId === user.id)
                      .some((c) => Boolean(c.hasPlayedSessions))
                  }
                  userAnchorId={user?.anchorId ?? null}
                />
              }
            />
            <Route path="character/:id" element={<CharacterSheetRoute basePath={basePath} />} />
            <Route path="prep/:episodeId" element={<PrepRoute basePath={basePath} />} />
            <Route
              path="monk-powers"
              element={
                user?.role === "gm" ? (
                  <MonkPowersAdmin basePath={basePath} />
                ) : (
                  <Navigate to={`${basePath}/list`} replace />
                )
              }
            />
            <Route path="*" element={<MfeNotFoundRedirect to={`${basePath}/list`} />} />
          </Routes>
        </div>
      </TopNav>
    </Page>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <InnerApp />
    </QueryClientProvider>
  );
}
