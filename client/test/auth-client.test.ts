import { describe, it, expect } from "vitest";
import { authClient } from "../lib/auth-client";

// This test suite verifies the functionality of the frontend authentication client, ensuring that it is properly instantiated with core authentication methods and that the deviceAuthorization plugin is attached.
describe("Frontend Auth Client", () => {
  it("should be instantiated with core Better Auth methods", () => {
    expect(authClient).toBeDefined();
    expect(typeof authClient.signIn).toBe("function");
    expect(typeof authClient.signOut).toBe("function");
    expect(typeof authClient.signUp).toBe("function");
    expect(typeof authClient.useSession).toBe("function");
  });

  it("should have deviceAuthorization plugin attached", () => {
    expect(authClient.device).toBeDefined();
  });
});
