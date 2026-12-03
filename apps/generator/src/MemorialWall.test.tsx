// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { MemorialWall } from "./MemorialWall";

describe("MemorialWall", () => {
  afterEach(() => {
    document.body.removeAttribute("data-theme");
  });

  it("sets data-theme='accent-dark' on document.body while mounted and restores on unmount", () => {
    expect(document.body.getAttribute("data-theme")).toBeNull();

    const { unmount } = render(
      <MemoryRouter>
        <MemorialWall
          basePath="/generator"
          isLoading={false}
          characters={[
            {
              id: 42,
              userId: 1,
              name: "Kalle Korhonen",
              archetype: "Sotilas",
              nicknames: ["Lukkoseppä"],
              removedFromPlayAt: "2026-12-03T08:00:00.000Z",
              removalEpisodeId: 3,
              removalEpisodeTitle: "Jakso 3",
              removalEpilogue: "Piti ilmalukon auki muille.",
            },
          ]}
        />
      </MemoryRouter>,
    );

    expect(document.body.getAttribute("data-theme")).toBe("accent-dark");
    expect(screen.getByText("Kalle Korhonen")).toBeTruthy();
    expect(screen.getByText("Jakso 3")).toBeTruthy();
    expect(screen.getByText("Piti ilmalukon auki muille.")).toBeTruthy();

    unmount();
    expect(document.body.getAttribute("data-theme")).toBeNull();
  });

  it("restores a previously set body data-theme on unmount", () => {
    document.body.setAttribute("data-theme", "inverted");

    const { unmount } = render(
      <MemoryRouter>
        <MemorialWall basePath="/generator" isLoading={false} characters={[]} />
      </MemoryRouter>,
    );

    expect(document.body.getAttribute("data-theme")).toBe("accent-dark");
    unmount();
    expect(document.body.getAttribute("data-theme")).toBe("inverted");
  });
});
