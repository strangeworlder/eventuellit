import {
  Badge,
  Breadcrumb,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Grid,
  HeadingLevelProvider,
  Hero,
  Link,
  PageBody,
  SkeletonCard,
  Stack,
  Text,
} from "@repo/ui";
import { useEffect, useMemo } from "react";
import { type CharacterListItem, isCharacterRemovedFromPlay } from "./api/characters";

export interface MemorialWallProps {
  characters: CharacterListItem[] | undefined;
  isLoading: boolean;
  basePath: string;
}

function getRemovedTimestamp(char: CharacterListItem): number {
  if (!char.removedFromPlayAt) return 0;
  const parsed = new Date(char.removedFromPlayAt).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function MemorialWall({ characters, isLoading, basePath }: MemorialWallProps) {
  useEffect(() => {
    const previousTheme = document.body.getAttribute("data-theme");
    document.body.setAttribute("data-theme", "accent-dark");
    return () => {
      if (previousTheme === null) {
        document.body.removeAttribute("data-theme");
      } else {
        document.body.setAttribute("data-theme", previousTheme);
      }
    };
  }, []);
  const fallenCharacters = useMemo(() => {
    if (!characters) return [];
    return characters
      .filter((char) => isCharacterRemovedFromPlay(char))
      .sort((a, b) => {
        const timeDiff = getRemovedTimestamp(b) - getRemovedTimestamp(a);
        if (timeDiff !== 0) return timeDiff;
        return b.id - a.id;
      });
  }, [characters]);

  return (
    <HeadingLevelProvider>
      <Hero title="Muistoseinä" description="Kaatuneet ja pelistä poistuneet hahmot." />
      <PageBody>
        <Breadcrumb
          items={[{ label: "Hahmot", to: `${basePath}/list` }, { label: "Muistoseinä" }]}
        />

        {isLoading && (
          <Grid responsive={{ base: 1, tablet: 2, desktop: 3 }} gap={8}>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </Grid>
        )}

        {!isLoading && fallenCharacters.length === 0 && (
          <EmptyState
            title="Muistoseinä on vielä tyhjä"
            description="Yhtään hahmoa ei ole vielä merkitty kuolleeksi tai pelistä poistuneeksi."
          />
        )}

        {!isLoading && fallenCharacters.length > 0 && (
          <Grid responsive={{ base: 1, tablet: 2, desktop: 3 }} gap={8}>
            {fallenCharacters.map((char) => {
              const nicknames = Array.isArray(char.nicknames)
                ? char.nicknames.filter((n) => typeof n === "string" && n.trim().length > 0)
                : [];
              const episodeLabel =
                char.removalEpisodeTitle ??
                (char.removalEpisodeId
                  ? char.episodes?.find((ep) => ep.id === char.removalEpisodeId)?.title
                  : null) ??
                null;
              const epilogue = char.removalEpilogue?.trim() ?? "";

              return (
                <Card key={char.id} variant="outline">
                  <CardHeader>
                    <CardTitle>{char.name}</CardTitle>
                    {nicknames.length > 0 && (
                      <Text variant="muted">{nicknames.map((n) => `”${n}”`).join(" · ")}</Text>
                    )}
                  </CardHeader>
                  <CardContent>
                    <Stack gap={4} className="w-full">
                      {episodeLabel && (
                        <div>
                          <Badge variant="outline">{episodeLabel}</Badge>
                        </div>
                      )}

                      {epilogue ? (
                        <Text variant="body">{epilogue}</Text>
                      ) : (
                        <Text variant="muted">Ei kirjattua epilogia.</Text>
                      )}

                      <div className="border-t border-[var(--theme-border-soft)] pt-3">
                        <Link href={`${basePath}/character/${char.id}`}>Avaa hahmolomake</Link>
                      </div>
                    </Stack>
                  </CardContent>
                </Card>
              );
            })}
          </Grid>
        )}
      </PageBody>
    </HeadingLevelProvider>
  );
}
