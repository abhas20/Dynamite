import { describe, it, expect } from "vitest";
import { ChatService } from "../src/service/chat.service.ts";

describe("ChatService - formatMessagesForModel", () => {
  const chatService = new ChatService();

  it("should preserve valid roles: user, system, assistant", () => {
    const input = [
      { role: "user", content: "hello" },
      { role: "assistant", content: "world" },
      { role: "system", content: "be concise" },
    ];

    const result = chatService.formatMessagesForModel(input);

    expect(result).toEqual([
      { role: "user", content: "hello" },
      { role: "assistant", content: "world" },
      { role: "system", content: "be concise" },
    ]);
  });

  it("should fallback unknown roles to 'user'", () => {
    const input = [
      { role: "tool", content: "output" },
      { role: "custom", content: "custom message" },
    ];

    const result = chatService.formatMessagesForModel(input);

    expect(result[0].role).toBe("user");
    expect(result[1].role).toBe("user");
  });

  it("should trim string content and stringify non-string content", () => {
    const input = [
      { role: "user", content: "   spaces around   " },
      { role: "assistant", content: { status: "ok" } as any },
    ];

    const result = chatService.formatMessagesForModel(input);

    expect(result[0].content).toBe("spaces around");
    expect(result[1].content).toBe('{"status":"ok"}');
  });
});
