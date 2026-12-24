import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("GET /api/health", () => {
  it("reports the database as disconnected without opening a database connection", async () => {
    const response = await request(createApp()).get("/api/health");

    expect(response.status).toBe(503);
    expect(response.body).toEqual({
      status: "degraded",
      database: { connected: false },
    });
  });
});
