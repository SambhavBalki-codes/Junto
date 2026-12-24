import express from "express";
import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { errorHandler } from "../src/middleware/errorHandler.js";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("errorHandler", () => {
  it("returns a generic response and logs unexpected server errors", async () => {
    const app = express();
    const error = new Error("sensitive internal details");
    const logError = vi.spyOn(console, "error").mockImplementation(() => {});

    app.get("/failure", (_request, _response, next) => next(error));
    app.use(errorHandler);

    const response = await request(app).get("/failure");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: { message: "Internal server error" },
    });
    expect(logError).toHaveBeenCalledWith(error);
  });
});
