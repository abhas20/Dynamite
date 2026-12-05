import { describe, it, expect, vi, beforeEach } from "vitest";
import fs from "fs";
import { getStoredApiKey, storeApiKey, clearStoredApiKey } from "../src/lib/config.ts";

describe("CLI Config (API Key Storage)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("should return null if config file does not exist", async () => {
    vi.spyOn(fs.promises, "readFile").mockRejectedValue(new Error("File not found"));

    const apiKey = await getStoredApiKey();
    expect(apiKey).toBeNull();
  });

  it("should return stored API key if present in config", async () => {
    vi.spyOn(fs.promises, "readFile").mockResolvedValue(
      JSON.stringify({ gemini_api_key: "AIzaSyTestKey123" })
    );

    const apiKey = await getStoredApiKey();
    expect(apiKey).toBe("AIzaSyTestKey123");
  });

  it("should store API key in config file", async () => {
    vi.spyOn(fs.promises, "mkdir").mockResolvedValue(undefined as any);
    vi.spyOn(fs.promises, "readFile").mockResolvedValue(JSON.stringify({ other: "data" }));
    const writeFileSpy = vi.spyOn(fs.promises, "writeFile").mockResolvedValue(undefined);

    await storeApiKey("AIzaSyNewKey456");

    expect(writeFileSpy).toHaveBeenCalledWith(
      expect.stringContaining("config.json"),
      expect.stringContaining("AIzaSyNewKey456"),
      "utf-8"
    );
  });

  it("should clear API key without deleting other config fields", async () => {
    vi.spyOn(fs.promises, "readFile").mockResolvedValue(
      JSON.stringify({ gemini_api_key: "AIzaSyKeyToDelete", other: "data" })
    );
    const writeFileSpy = vi.spyOn(fs.promises, "writeFile").mockResolvedValue(undefined);

    await clearStoredApiKey();

    expect(writeFileSpy).toHaveBeenCalled();
    const writtenContent = JSON.parse(writeFileSpy.mock.calls[0][1] as string);
    expect(writtenContent.gemini_api_key).toBeUndefined();
    expect(writtenContent.other).toBe("data");
  });
});
