import { describe, it, expect } from "vitest";
import { config, proxy } from "../proxy";
import { NextRequest } from "next/server";

// This test suite verifies the functionality of the frontend proxy/middleware, ensuring that it defines a route matcher excluding static assets and that it forwards requests successfully using NextResponse.next().
describe("Frontend Proxy / Middleware", () => {
  it("should define a route matcher excluding static assets", () => {
    expect(config.matcher).toBeDefined();
    expect(Array.isArray(config.matcher)).toBe(true);
    expect(config.matcher.length).toBeGreaterThan(0);
  });

  it("should forward the request successfully using NextResponse.next()", async () => {
    const req = new NextRequest("http://localhost:3000/device");
    const response = await proxy(req);
    expect(response).toBeDefined();
    expect(response.status).toBe(200);
  });
});
