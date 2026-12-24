import { afterEach, describe, expect, it } from "vitest";
import { connectToDatabase } from "../src/config/database.js";

describe("connectToDatabase", () => {
  const originalUri = process.env.MONGODB_URI;

  afterEach(() => {
    if (originalUri === undefined) {
      delete process.env.MONGODB_URI;
    } else {
      process.env.MONGODB_URI = originalUri;
    }
  });

  it("explains how to configure a missing Atlas URI", async () => {
    delete process.env.MONGODB_URI;

    await expect(connectToDatabase()).rejects.toMatchObject({
      code: "MONGODB_URI_MISSING",
      message: "MongoDB Atlas URI is missing. Set MONGODB_URI in server/.env.",
    });
  });
});
