import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";
import { LIMITS, parseContact } from "@/lib/contact";

const valid = { name: "Asha", email: "asha@example.com", message: "Hello" };
const post = (body: unknown) =>
  POST(new Request("http://test/api/contact", {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
  }));

describe("parseContact", () => {
  it("accepts and trims a valid message", () => {
    expect(parseContact({ ...valid, name: "  Asha\n Rao " })).toEqual({
      ok: true,
      data: { ...valid, name: "Asha Rao" },
    });
  });

  it.each([null, undefined, "text", {}, { name: 1, email: [], message: {} }])("rejects %j", (input) => {
    const result = parseContact(input);
    expect(!result.ok && Object.keys(result.errors)).toEqual(["name", "email", "message"]);
  });

  it.each(["asha", "asha@", "a b@example.com", "a@x.com,b@y.com"])("rejects the email %s", (email) => {
    expect(parseContact({ ...valid, email }).ok).toBe(false);
  });

  it("rejects a message that is too long", () => {
    expect(parseContact({ ...valid, message: "x".repeat(LIMITS.message + 1) }).ok).toBe(false);
  });
});

describe("POST /api/contact", () => {
  const send = vi.fn();
  beforeEach(() => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("CONTACT_TO", "me@example.com");
    vi.stubGlobal("fetch", send.mockReset().mockResolvedValue(new Response("{}")));
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("sends a valid message", async () => {
    expect((await post(valid)).status).toBe(200);
    expect(JSON.parse(send.mock.calls[0][1].body)).toMatchObject({
      to: "me@example.com",
      reply_to: "asha@example.com",
    });
  });

  it("drops messages from bots without sending them", async () => {
    expect((await post({ ...valid, website: "spam" })).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  it("returns clear errors", async () => {
    expect((await post("not json")).status).toBe(400);
    expect((await post("null")).status).toBe(400);
    expect((await post({ ...valid, email: "" })).status).toBe(422);
    expect((await post("x".repeat(20_001))).status).toBe(413);
    send.mockResolvedValue(new Response("", { status: 500 }));
    expect((await post(valid)).status).toBe(502);
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await post(valid)).status).toBe(503);
  });
});
