import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../src/index.ts";

describe("Express Server Endpoints", () => {
  it("GET / should return server health message", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.text).toBe("Dynamite Server is Running");
  });

  it("GET /device should redirect to frontend with user_code", async () => {
    const res = await request(app).get("/device?user_code=XYZ987");
    expect(res.status).toBe(302);
    expect(res.header.location).toContain("/device?user_code=XYZ987");
  });
});
