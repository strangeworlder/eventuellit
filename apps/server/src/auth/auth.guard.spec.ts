import type { ExecutionContext } from "@nestjs/common";
import { UnauthorizedException } from "@nestjs/common";
import type { JwtService } from "@nestjs/jwt";
import { describe, expect, it, vi } from "vitest";
import { JwtAuthGuard } from "./auth.guard";
import { OptionalJwtAuthGuard } from "./optional-jwt-auth.guard";

function createHttpContext(request: Record<string, unknown>): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => request,
    }),
  } as unknown as ExecutionContext;
}

describe("JwtAuthGuard", () => {
  it("populates request.user with only id and role, omitting any PII claims", async () => {
    const verify = vi.fn().mockReturnValue({
      sub: 42,
      role: "player",
      email: "legacy@example.com",
      username: "LegacyName",
    });
    const guard = new JwtAuthGuard({ verify } as unknown as JwtService);
    const req: Record<string, unknown> = {
      headers: { authorization: "Bearer signed-token" },
      cookies: {},
    };

    const allowed = await guard.canActivate(createHttpContext(req));

    expect(allowed).toBe(true);
    expect(req.user).toEqual({ id: 42, role: "player" });
  });

  it("throws UnauthorizedException when no token is present", async () => {
    const guard = new JwtAuthGuard({ verify: vi.fn() } as unknown as JwtService);
    const req: Record<string, unknown> = { headers: {}, cookies: {} };

    await expect(guard.canActivate(createHttpContext(req))).rejects.toThrow(UnauthorizedException);
  });
});

describe("OptionalJwtAuthGuard", () => {
  it("populates request.user with only id and role when cookie token is valid", async () => {
    const verify = vi.fn().mockReturnValue({
      sub: 7,
      role: "gm",
      email: "legacy-gm@example.com",
      username: "LegacyGM",
    });
    const guard = new OptionalJwtAuthGuard({ verify } as unknown as JwtService);
    const req: Record<string, unknown> = {
      headers: {},
      cookies: { auth_token: "cookie-jwt" },
    };

    const allowed = await guard.canActivate(createHttpContext(req));

    expect(allowed).toBe(true);
    expect(req.user).toEqual({ id: 7, role: "gm" });
  });
});
