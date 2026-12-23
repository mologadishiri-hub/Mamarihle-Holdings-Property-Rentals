import { afterEach, describe, expect, it, vi } from "vitest";
import { sendEnquiry, TRACKING_URL } from "@/lib/tracking";

const details = {
  name: "QA Visitor",
  phone: "0830000000",
  area: "Vusimuzi",
  room: "Any suitable room",
  message: "Viewing enquiry",
};

afterEach(() => vi.unstubAllGlobals());

describe("viewing enquiry transport", () => {
  it("posts the requested fields only to TRACKING_URL", async () => {
    const fetchMock = vi.fn().mockResolvedValue({});
    vi.stubGlobal("fetch", fetchMock);
    await sendEnquiry(details);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(TRACKING_URL, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams({ type: "enquiry", ...details }),
    });
  });

  it("accepts an opaque response without reading any response properties", async () => {
    // A thenable check is intrinsic to promises; permit that property only.
    const response = new Proxy({}, {
      get(_target, key) {
        if (key === "then") return undefined;
        throw new Error("Opaque response must not be read");
      },
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response));
    await expect(sendEnquiry(details)).resolves.toBeUndefined();
  });

  it("propagates a network failure so the form can show an error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Offline")));
    await expect(sendEnquiry(details)).rejects.toThrow("Offline");
  });
});