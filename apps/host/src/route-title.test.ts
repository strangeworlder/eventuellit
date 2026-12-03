import { describe, expect, test } from "vitest";

import { buildDocumentTitle } from "./route-title";

describe("buildDocumentTitle", () => {
  test("returns host title on root", () => {
    expect(buildDocumentTitle("/")).toBe("Eventuellit");
  });

  test("uses known top-level route labels", () => {
    expect(buildDocumentTitle("/generator")).toBe("Eventuellit: Hahmopaja");
    expect(buildDocumentTitle("/alus")).toBe("Eventuellit: Alus");
    expect(buildDocumentTitle("/alus/valiaika")).toBe("Eventuellit: Alus - Väliaika");
    expect(buildDocumentTitle("/ruleset")).toBe("Eventuellit: Säännöt");
    expect(buildDocumentTitle("/ruleset/poytakulttuuri")).toBe(
      "Eventuellit: Säännöt - Pöytäkulttuuri",
    );
    expect(buildDocumentTitle("/episodes")).toBe("Eventuellit: Jaksot");
    expect(buildDocumentTitle("/muutosloki")).toBe("Eventuellit: Muutosloki");
  });

  test("appends nested route details for microfrontend paths", () => {
    expect(buildDocumentTitle("/ruleset/maailma/perus-asiat")).toBe(
      "Eventuellit: Säännöt - Maailma / Perus Asiat",
    );
    expect(buildDocumentTitle("/world/pyhimykset")).toBe("Eventuellit: Maailma - Pyhimykset");
    expect(buildDocumentTitle("/world/pyhimykset/12")).toBe(
      "Eventuellit: Maailma - Pyhimykset / 12",
    );
    expect(buildDocumentTitle("/world/tekstit")).toBe("Eventuellit: Maailma - Tekstit");
    expect(buildDocumentTitle("/world/tekstit/meripihkan-teesit")).toBe(
      "Eventuellit: Maailma - Tekstit / Meripihkan Teesit",
    );
  });

  test("normalizes unknown route segments and decodes url values", () => {
    expect(buildDocumentTitle("/oma-mfe/teema%20testi")).toBe("Eventuellit: Oma Mfe - Teema Testi");
  });
});
