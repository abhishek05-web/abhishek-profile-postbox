import { describe, expect, it, vi } from "vitest";

import { deliverContact } from "@/lib/contact-delivery";

const input = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opening",
  message: "We would love to talk about an internship.",
  trap: "",
};

describe("contact message delivery", () => {
  it("saves the message and emails it", async () => {
    const save = vi.fn().mockResolvedValue(true);
    const email = vi.fn().mockResolvedValue(undefined);
    expect(await deliverContact(input, { save, email })).toEqual({ saved: true, emailed: true });
    expect(email).toHaveBeenCalledWith(input);
  });

  it("still succeeds when only one channel works", async () => {
    const ok = vi.fn().mockResolvedValue(undefined);
    const down = vi.fn().mockRejectedValue(new Error("down"));
    expect(await deliverContact(input, { save: down, email: ok })).toEqual({
      saved: false,
      emailed: true,
    });
    expect(
      await deliverContact(input, { save: vi.fn().mockResolvedValue(true), email: down }),
    ).toEqual({ saved: true, emailed: false });
  });

  it("fails when the message reached neither channel", async () => {
    const save = vi.fn().mockResolvedValue(false);
    const email = vi.fn().mockRejectedValue(new Error("down"));
    await expect(deliverContact(input, { save, email })).rejects.toThrow();
  });

  it("never emails a message with the hidden bot field filled", async () => {
    const save = vi.fn().mockResolvedValue(true);
    const email = vi.fn().mockResolvedValue(undefined);
    await deliverContact({ ...input, trap: "spam" }, { save, email });
    expect(email).not.toHaveBeenCalled();
  });
});
