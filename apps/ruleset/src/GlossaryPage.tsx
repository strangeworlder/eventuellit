import { scrollElementIntoScrollRoot } from "@repo/ui/components/article-navigation-utils";
import { Badge } from "@repo/ui/components/Badge";
import { Breadcrumb } from "@repo/ui/components/Breadcrumb";
import { Button } from "@repo/ui/components/Button";
import { Card, CardContent } from "@repo/ui/components/Card";
import { GameTerm } from "@repo/ui/components/GameTerm";
import { Heading, HeadingLevelProvider } from "@repo/ui/components/Heading";
import { Hero } from "@repo/ui/components/Hero";
import { Input } from "@repo/ui/components/Input";
import { Grid, Stack } from "@repo/ui/components/Layout";
import { Link } from "@repo/ui/components/Link";
import { PageBody } from "@repo/ui/components/Page";
import { Separator } from "@repo/ui/components/Separator";
import { Text } from "@repo/ui/components/Text";
import { ToggleButton } from "@repo/ui/components/ToggleButton";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  GLOSSARY_CATEGORIES,
  type GlossaryCategory,
  getGlossaryTermId,
  glossary,
} from "./glossary";

const CATEGORY_BADGE_VARIANT: Record<
  GlossaryCategory,
  "solid" | "outline" | "highlight" | "highlight-solid" | "ghost"
> = {
  Mekaniikka: "highlight-solid",
  Hahmo: "solid",
  Taistelu: "highlight",
  Vaurio: "outline",
  "Kehitys ja väliaika": "ghost",
  Maailma: "highlight",
};

interface GlossaryPageProps {
  basePath: string;
}

export function GlossaryPage({ basePath }: GlossaryPageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [filter, setFilter] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory | null>(null);
  const [highlightedTermId, setHighlightedTermId] = useState<string | null>(null);
  const [pendingScrollTermId, setPendingScrollTermId] = useState<string | null>(null);

  const normalized = filter.toLowerCase().trim();

  // Capture scroll target from RulesetSearch (Ctrl+K) and clear router state
  useEffect(() => {
    const scrollTarget = (location.state as { scrollToTerm?: string } | null)?.scrollToTerm;
    if (!scrollTarget) return;

    setFilter("");
    setSelectedCategory(null);
    setHighlightedTermId(scrollTarget);
    setPendingScrollTermId(scrollTarget);
    navigate(location.pathname, { replace: true, state: {} });
  }, [location.state, location.pathname, navigate]);

  // Perform double-rAF scroll after any filter reset has painted
  useEffect(() => {
    if (!pendingScrollTermId) return;

    let cancelled = false;
    let firstFrame = 0;
    let secondFrame = 0;

    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        if (cancelled) return;
        if (!scrollElementIntoScrollRoot(pendingScrollTermId)) {
          document.getElementById(pendingScrollTermId)?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
        setPendingScrollTermId(null);
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [pendingScrollTermId]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<GlossaryCategory, number>();
    for (const entry of glossary) {
      counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    return glossary.filter((entry) => {
      if (selectedCategory && entry.category !== selectedCategory) return false;
      if (!normalized) return true;
      return (
        entry.term.toLowerCase().includes(normalized) ||
        entry.definition.toLowerCase().includes(normalized)
      );
    });
  }, [normalized, selectedCategory]);

  const byCategory = useMemo(
    () =>
      GLOSSARY_CATEGORIES.map((cat) => ({
        category: cat,
        entries: filtered.filter((e) => e.category === cat),
      })).filter((g) => g.entries.length > 0),
    [filtered],
  );

  const totalCount = filtered.length;
  const hasActiveFilters = Boolean(normalized || selectedCategory);

  const handleSectionLink = useCallback(
    (pageId: string, sectionId: string) => {
      const targetPath = basePath === "/" ? `/${pageId}` : `${basePath}/${pageId}`;
      navigate(targetPath, { state: { scrollToSection: sectionId } });
    },
    [basePath, navigate],
  );

  const handleResetFilters = useCallback(() => {
    setFilter("");
    setSelectedCategory(null);
    setHighlightedTermId(null);
  }, []);

  return (
    <HeadingLevelProvider>
      <Hero
        title="Sanasto"
        description="Pelin keskeiset mekaniikat, väliaikakäsitteet ja maailman perussanasto."
      />
      <PageBody>
        <Breadcrumb
          className="mb-6"
          items={[
            { label: "Säännöt", to: basePath === "/" ? "/" : basePath },
            { label: "Sanasto" },
          ]}
        />

        <Stack gap={4} className="mb-8">
          <div className="flex flex-col tablet:flex-row tablet:items-end gap-4">
            <div className="flex-1 max-w-sm">
              <Input
                placeholder="Etsi termiä tai määritelmää..."
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setHighlightedTermId(null);
                }}
                aria-label="Etsi sanastosta"
              />
            </div>
            {hasActiveFilters && (
              <Text variant="muted" className="shrink-0 pb-2">
                {totalCount} {totalCount === 1 ? "tulos" : "tulosta"}
              </Text>
            )}
          </div>

          <fieldset className="flex flex-wrap items-center gap-2 border-0 p-0 m-0">
            <legend className="sr-only">Suodata kategorian mukaan</legend>
            <ToggleButton
              type="button"
              pressed={selectedCategory === null}
              onClick={() => {
                setSelectedCategory(null);
                setHighlightedTermId(null);
              }}
            >
              {`Kaikki (${glossary.length})`}
            </ToggleButton>
            {GLOSSARY_CATEGORIES.map((category) => {
              const count = categoryCounts.get(category) ?? 0;
              return (
                <ToggleButton
                  key={category}
                  type="button"
                  pressed={selectedCategory === category}
                  onClick={() => {
                    setSelectedCategory((prev) => (prev === category ? null : category));
                    setHighlightedTermId(null);
                  }}
                >
                  {`${category} (${count})`}
                </ToggleButton>
              );
            })}
          </fieldset>
        </Stack>

        {byCategory.length === 0 && (
          <Stack gap={4} align="center" className="py-16 text-center">
            <Text variant="muted">
              {filter
                ? `Ei tuloksia haulle "${filter}"`
                : "Valitussa kategoriassa ei löytynyt termejä."}
            </Text>
            {hasActiveFilters && (
              <Button type="button" variant="outline" onClick={handleResetFilters}>
                Näytä kaikki termit
              </Button>
            )}
          </Stack>
        )}

        <Stack gap={16}>
          {byCategory.map(({ category, entries }) => (
            <section key={category} aria-labelledby={`category-${category}`}>
              <HeadingLevelProvider>
                <div className="flex items-center gap-3 mb-6">
                  <Heading id={`category-${category}`} variant="h3">
                    {category}
                  </Heading>
                  <Badge variant={CATEGORY_BADGE_VARIANT[category]}>{entries.length}</Badge>
                </div>

                <Separator variant="medium" className="mb-6" />

                <Grid responsive={{ base: 1, tablet: 2 }} gap={4}>
                  {entries.map((entry) => {
                    const termId = getGlossaryTermId(entry.term);
                    const isHighlighted = highlightedTermId === termId;
                    const targetHref =
                      entry.sectionPageId && entry.sectionId
                        ? basePath === "/"
                          ? `/${entry.sectionPageId}#${entry.sectionId}`
                          : `${basePath}/${entry.sectionPageId}#${entry.sectionId}`
                        : undefined;

                    return (
                      <Card
                        key={entry.term}
                        id={termId}
                        variant={isHighlighted ? "callout" : "outline"}
                        className="scroll-mt-24"
                      >
                        <CardContent variant="rule">
                          <GameTerm variant="label">{entry.term}</GameTerm>
                          <Text variant="body-relaxed">{entry.definition}</Text>
                          {entry.sectionPageId && entry.sectionId && targetHref && (
                            <div className="mt-1">
                              <Link
                                href={targetHref}
                                onClick={(e) => {
                                  e.preventDefault();
                                  if (entry.sectionPageId && entry.sectionId) {
                                    handleSectionLink(entry.sectionPageId, entry.sectionId);
                                  }
                                }}
                              >
                                Lue lisää →
                              </Link>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </Grid>
              </HeadingLevelProvider>
            </section>
          ))}
        </Stack>

        {!hasActiveFilters && (
          <div className="mt-16 pt-8 border-t border-[var(--theme-border-soft)]">
            <Text variant="small">
              {glossary.length} termiä yhteensä · {GLOSSARY_CATEGORIES.length} kategoriaa
            </Text>
          </div>
        )}
      </PageBody>
    </HeadingLevelProvider>
  );
}
