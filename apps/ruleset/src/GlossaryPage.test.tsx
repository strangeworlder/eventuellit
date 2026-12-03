// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GlossaryPage } from "./GlossaryPage";
import { GLOSSARY_CATEGORIES, getGlossaryTermId, glossary } from "./glossary";

vi.mock("@repo/ui/components/Hero", () => ({
  Hero: ({ title, description }: { title: string; description?: string }) => (
    <header>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  ),
}));

afterEach(() => {
  cleanup();
});

function renderGlossary(
  initialEntries: Array<string | { pathname: string; state?: unknown }> = ["/ruleset/sanasto"],
) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/ruleset/sanasto" element={<GlossaryPage basePath="/ruleset" />} />
        <Route path="/ruleset/:pageId" element={<div data-testid="ruleset-target" />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("GlossaryPage", () => {
  it("renders all categories and terms by default", () => {
    renderGlossary();

    for (const category of GLOSSARY_CATEGORIES) {
      expect(screen.getByRole("heading", { name: category })).toBeInTheDocument();
    }

    expect(
      screen.getByText(
        `${glossary.length} termiä yhteensä · ${GLOSSARY_CATEGORIES.length} kategoriaa`,
      ),
    ).toBeInTheDocument();
  });

  it("filters terms by category toggle buttons", () => {
    renderGlossary();

    const worldCount = glossary.filter((e) => e.category === "Maailma").length;
    const worldButton = screen.getByRole("button", { name: `Maailma (${worldCount})` });
    fireEvent.click(worldButton);

    expect(worldButton).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "Maailma" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Mekaniikka" })).not.toBeInTheDocument();
    expect(screen.getByText("Aamunkoi")).toBeInTheDocument();
    expect(screen.queryByText("Noppakoura")).not.toBeInTheDocument();

    // Clicking the active category toggles back to all
    fireEvent.click(worldButton);
    expect(screen.getByRole("heading", { name: "Mekaniikka" })).toBeInTheDocument();
  });

  it("filters by search query and resets via empty-state button", () => {
    renderGlossary();

    const input = screen.getByRole("textbox", { name: "Etsi sanastosta" });
    fireEvent.change(input, { target: { value: "Keikkavalmistautuminen" } });

    expect(screen.getByText("1 tulos")).toBeInTheDocument();
    expect(screen.getByText("Keikkavalmistautuminen")).toBeInTheDocument();
    expect(screen.queryByText("Noppakoura")).not.toBeInTheDocument();

    fireEvent.change(input, { target: { value: "olematonhakusana123" } });
    expect(screen.getByText('Ei tuloksia haulle "olematonhakusana123"')).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Näytä kaikki termit" }));
    expect(screen.getByText("Noppakoura")).toBeInTheDocument();
  });

  it("highlights and scrolls to target term when navigated with scrollToTerm state", async () => {
    const targetId = getGlossaryTermId("Kello");
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    renderGlossary([
      {
        pathname: "/ruleset/sanasto",
        state: { scrollToTerm: targetId },
      },
    ]);

    const card = document.getElementById(targetId);
    expect(card).not.toBeNull();
    expect(card).toHaveAttribute("data-variant", "callout");

    await waitFor(() => {
      expect(scrollIntoViewMock).toHaveBeenCalled();
    });
  });
});
