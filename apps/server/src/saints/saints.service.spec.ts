import { BadRequestException, ForbiddenException, NotFoundException } from "@nestjs/common";
import { Test, type TestingModule } from "@nestjs/testing";
import { vi } from "vitest";
import type { AuthUser } from "../auth/current-user.decorator";
import { DATABASE_CONNECTION } from "../db/db.module";
import { SaintsService, UNKNOWN_SAINT_LABEL } from "./saints.service";

function createQueryChain(resolvedValue: unknown) {
  const chain: Record<string, unknown> = {
    from: vi.fn().mockReturnThis(),
    leftJoin: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    values: vi.fn().mockReturnThis(),
    set: vi.fn().mockReturnThis(),
    onConflictDoNothing: vi.fn().mockResolvedValue(undefined),
    returning: vi.fn().mockResolvedValue(resolvedValue),
    // biome-ignore lint/suspicious/noThenProperty: Drizzle query builders are thenables
    then: (resolve: (value: unknown) => unknown, reject?: (reason: unknown) => unknown) =>
      Promise.resolve(resolvedValue).then(resolve, reject),
  };
  return chain;
}

const playerUser: AuthUser = {
  id: 10,
  email: "pelaaja@example.com",
  role: "player",
  username: "PelaajaA",
};

const otherPlayerUser: AuthUser = {
  id: 20,
  email: "toinen@example.com",
  role: "player",
  username: "PelaajaB",
};

const gmUser: AuthUser = {
  id: 1,
  email: "pj@example.com",
  role: "gm",
  username: "Pelinjohtaja",
};

describe("SaintsService", () => {
  let service: SaintsService;
  let mockDb: {
    select: ReturnType<typeof vi.fn>;
    insert: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    delete: ReturnType<typeof vi.fn>;
    execute: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    mockDb = {
      select: vi.fn(),
      insert: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      execute: vi.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SaintsService,
        {
          provide: DATABASE_CONNECTION,
          useValue: mockDb,
        },
      ],
    }).compile();

    service = module.get<SaintsService>(SaintsService);
  });

  it("ensures tables and seeds canonical 1-12 rows (including hidden Testi at 12) on module init", async () => {
    await service.onModuleInit();
    expect(mockDb.execute).toHaveBeenCalledTimes(4);
  });

  it("masks unseen saint names (including Testi at 12) and hides notes from unauthenticated visitors", async () => {
    mockDb.select
      .mockReturnValueOnce(
        createQueryChain([
          { id: 8, rollCode: "8", name: "Aksios" },
          { id: 12, rollCode: "12", name: "Testi" },
          { id: 13, rollCode: "K", name: "Keinotekoinen" },
        ]),
      )
      .mockReturnValueOnce(
        createQueryChain([
          { id: 101, slug: "kaski", title: "Kaski", order: 3, tyrannyRolls: ["8", "K"] },
          { id: 102, slug: "luonnos", title: "Luonnos", order: 13, tyrannyRolls: ["12", "X"] },
        ]),
      )
      .mockReturnValueOnce(
        createQueryChain([
          { episodeId: 101, sessionNumber: 1, recapPublished: true },
          { episodeId: 102, sessionNumber: 1, recapPublished: false },
        ]),
      );

    const result = await service.findAll(undefined);

    expect(result.notesVisible).toBe(false);
    // 1-12 + published letter K (draft letter X must NOT appear)
    expect(result.saints.map((s) => s.rollCode)).toEqual([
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
      "K",
    ]);

    const aksios = result.saints.find((s) => s.rollCode === "8");
    expect(aksios?.displayName).toBe("Aksios");
    expect(aksios?.isRevealed).toBe(true);
    expect(aksios?.noteCount).toBeNull();
    expect(aksios && "gmName" in aksios).toBe(false);

    const slot12 = result.saints.find((s) => s.rollCode === "12");
    expect(slot12?.displayName).toBe(UNKNOWN_SAINT_LABEL);
    expect(slot12?.isRevealed).toBe(false);
    expect(slot12?.appearances).toEqual([]);
    expect(slot12 && "gmName" in slot12).toBe(false);

    const letterK = result.saints.find((s) => s.rollCode === "K");
    expect(letterK?.displayName).toBe("Keinotekoinen");
    expect(letterK?.isCanonical).toBe(false);
  });

  it("shows gmName and draft appearances to GM while still showing player-facing displayName", async () => {
    mockDb.select
      .mockReturnValueOnce(createQueryChain([{ id: 12, rollCode: "12", name: "Testi" }]))
      .mockReturnValueOnce(
        createQueryChain([
          { id: 102, slug: "luonnos", title: "Luonnos", order: 13, tyrannyRolls: ["12", "X"] },
        ]),
      )
      .mockReturnValueOnce(
        createQueryChain([{ episodeId: 102, sessionNumber: 1, recapPublished: false }]),
      )
      .mockReturnValueOnce(createQueryChain([{ saintRollCode: "12" }]));

    const result = await service.findAll(gmUser);

    expect(result.notesVisible).toBe(true);
    const slot12 = result.saints.find((s) => s.rollCode === "12");
    expect(slot12?.displayName).toBe(UNKNOWN_SAINT_LABEL);
    expect(slot12?.gmName).toBe("Testi");
    expect(slot12?.noteCount).toBe(1);
    expect(slot12?.appearances).toEqual([
      { episodeId: 102, slug: "luonnos", title: "Luonnos", order: 13, isPublished: false },
    ]);
    expect(result.saints.some((s) => s.rollCode === "X")).toBe(true);
  });

  it("returns empty notes and notesVisible=false on findOne for anonymous callers", async () => {
    mockDb.select
      .mockReturnValueOnce(createQueryChain([{ id: 12, rollCode: "12", name: "Testi" }]))
      .mockReturnValueOnce(createQueryChain([]))
      .mockReturnValueOnce(createQueryChain([]));

    const result = await service.findOne("12", undefined);

    expect(result.notesVisible).toBe(false);
    expect(result.notes).toEqual([]);
    expect(result.saint.displayName).toBe(UNKNOWN_SAINT_LABEL);
    expect("gmName" in result.saint).toBe(false);
  });

  it("rejects unpublished letter roll for non-GM on findOne", async () => {
    mockDb.select
      .mockReturnValueOnce(createQueryChain([{ id: 99, rollCode: "X", name: "Salainen" }]))
      .mockReturnValueOnce(
        createQueryChain([{ id: 5, slug: "ep5", title: "Ep 5", order: 5, tyrannyRolls: ["X"] }]),
      )
      .mockReturnValueOnce(
        createQueryChain([{ episodeId: 5, sessionNumber: 1, recapPublished: false }]),
      );

    await expect(service.findOne("x", playerUser)).rejects.toThrow(NotFoundException);
  });

  it("allows player to create a note on an unseen [TUNTEMATON] saint using an archived own character", async () => {
    const now = new Date();
    mockDb.select
      .mockReturnValueOnce(
        createQueryChain([
          {
            id: 42,
            userId: playerUser.id,
            name: "Vanha Veteraani",
            removedFromPlayAt: new Date("2026-01-01"),
          },
        ]),
      )
      .mockReturnValueOnce(createQueryChain([{ rollCode: "12" }]));

    mockDb.insert.mockReturnValueOnce(
      createQueryChain([
        {
          id: 500,
          saintRollCode: "12",
          userId: playerUser.id,
          characterId: 42,
          authorSignature: "Vanha Veteraani",
          episodeId: null,
          title: "Kuiskaus pimeässä",
          content: "Joku mainitsi kahdennentoista.",
          createdAt: now,
          updatedAt: now,
        },
      ]),
    );

    const created = await service.createNote(
      "12",
      {
        characterId: 42,
        title: "Kuiskaus pimeässä",
        content: "Joku mainitsi kahdennentoista.",
      },
      playerUser,
    );

    expect(created.authorSignature).toBe("Vanha Veteraani");
    expect(created.characterRemovedFromPlay).toBe(true);
    expect(created.canEdit).toBe(true);
    expect(created.canDelete).toBe(true);
  });

  it("rejects player signing a note with another player's character", async () => {
    mockDb.select.mockReturnValueOnce(
      createQueryChain([
        {
          id: 77,
          userId: otherPlayerUser.id,
          name: "Toisen Hahmo",
          removedFromPlayAt: null,
        },
      ]),
    );

    await expect(
      service.createNote("8", { characterId: 77, content: "Havainto" }, playerUser),
    ).rejects.toThrow(ForbiddenException);
  });

  it("requires players to pick a character (cannot use customSignature)", async () => {
    await expect(
      service.createNote("8", { customSignature: "Tuntematon lähde", content: "Huhu" }, playerUser),
    ).rejects.toThrow(BadRequestException);
  });

  it("allows GM to create a note with a free-text customSignature", async () => {
    const now = new Date();
    mockDb.select.mockReturnValueOnce(createQueryChain([{ rollCode: "8" }]));
    mockDb.insert.mockReturnValueOnce(
      createQueryChain([
        {
          id: 501,
          saintRollCode: "8",
          userId: gmUser.id,
          characterId: null,
          authorSignature: "Nimettömäksi jäänyt mekaanikko",
          episodeId: null,
          title: null,
          content: "Älä katso miekkaan.",
          createdAt: now,
          updatedAt: now,
        },
      ]),
    );

    const created = await service.createNote(
      "8",
      { customSignature: "Nimettömäksi jäänyt mekaanikko", content: "Älä katso miekkaan." },
      gmUser,
    );

    expect(created.characterId).toBeNull();
    expect(created.isCustomSignature).toBe(true);
    expect(created.authorSignature).toBe("Nimettömäksi jäänyt mekaanikko");
  });

  it("forbids both other players AND GM from editing someone else's note", async () => {
    mockDb.select.mockReturnValueOnce(
      createQueryChain([
        {
          id: 500,
          saintRollCode: "8",
          userId: playerUser.id,
          characterId: 42,
          authorSignature: "Vanha Veteraani",
          episodeId: null,
          title: null,
          content: "Alkuperäinen",
        },
      ]),
    );

    await expect(service.updateNote("8", 500, { content: "Muokattu" }, gmUser)).rejects.toThrow(
      ForbiddenException,
    );

    mockDb.select.mockReturnValueOnce(
      createQueryChain([
        {
          id: 500,
          saintRollCode: "8",
          userId: playerUser.id,
          characterId: 42,
          authorSignature: "Vanha Veteraani",
          episodeId: null,
          title: null,
          content: "Alkuperäinen",
        },
      ]),
    );

    await expect(
      service.updateNote("8", 500, { content: "Muokattu" }, otherPlayerUser),
    ).rejects.toThrow(ForbiddenException);
  });

  it("forbids another player from deleting a note, but allows GM moderation delete", async () => {
    mockDb.select.mockReturnValueOnce(createQueryChain([{ id: 500, userId: playerUser.id }]));
    await expect(service.deleteNote("8", 500, otherPlayerUser)).rejects.toThrow(ForbiddenException);

    mockDb.select.mockReturnValueOnce(createQueryChain([{ id: 500, userId: playerUser.id }]));
    mockDb.delete.mockReturnValueOnce(createQueryChain(undefined));

    await expect(service.deleteNote("8", 500, gmUser)).resolves.toEqual({ deleted: true });
  });
});
