import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

const mockNotifyOwner = vi.fn();

vi.mock("./_core/notification", () => ({
  notifyOwner: mockNotifyOwner,
}));

const fetchMock = vi.fn();
vi.stubGlobal("fetch", fetchMock);

const { appRouter } = await import("./routers");

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("inquiry.submit", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    mockNotifyOwner.mockReset();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("forwards the inquiry to the inbox and notifies the owner", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ success: "true" }),
    });
    mockNotifyOwner.mockResolvedValue(true);

    const caller = appRouter.createCaller(createPublicContext());

    const result = await caller.inquiry.submit({
      inquiryType: "booking",
      fullName: "James Example",
      email: "james@example.com",
      phone: "555-123-4567",
      organization: "InBecomingOne Community",
      interest: "Speaking engagement",
      preferredTimeframe: "Fall retreat",
      message: "We would love to invite James and Lawanda to speak to our married couples weekend.",
      website: "",
    });

    expect(result).toEqual({ success: true, notificationSent: true, filtered: false });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://formsubmit.co/ajax/inbecomingone@gmail.com",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Accept: "application/json",
          "Content-Type": "application/json",
        }),
      })
    );

    const [, requestInit] = fetchMock.mock.calls[0] ?? [];
    const parsedBody = JSON.parse(requestInit.body as string);
    expect(parsedBody).toMatchObject({
      name: "James Example",
      email: "james@example.com",
      phone: "555-123-4567",
      organization: "InBecomingOne Community",
      interest: "Speaking engagement",
      preferredTimeframe: "Fall retreat",
      inquiryType: "booking",
      _template: "table",
      _captcha: "false",
    });
    expect(String(parsedBody._subject)).toContain("InBecomingOne Booking request from James Example");

    expect(mockNotifyOwner).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "New InBecomingOne booking inquiry",
        content: expect.stringContaining("James Example"),
      })
    );
  });

  it("fails when the email forwarding service rejects the submission", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Server Error",
      text: async () => "failure",
    });

    const caller = appRouter.createCaller(createPublicContext());

    await expect(
      caller.inquiry.submit({
        inquiryType: "contact",
        fullName: "Lawanda Example",
        email: "lawanda@example.com",
        phone: "",
        organization: "",
        interest: "General inquiry",
        preferredTimeframe: "",
        message: "We would like to learn more about coaching options for our marriage.",
        website: "",
      })
    ).rejects.toThrow(/Failed to forward inquiry email/);

    expect(mockNotifyOwner).not.toHaveBeenCalled();
  });
});
