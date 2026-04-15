import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 5;
const submissionRateLimit = new Map<string, { count: number; resetAt: number }>();

const inquirySchema = z.object({
  inquiryType: z.enum(["contact", "booking"]),
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  interest: z.string().trim().min(2).max(120),
  preferredTimeframe: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(20).max(4000),
  website: z.string().trim().max(200).optional().or(z.literal("")),
});

type InquiryInput = z.infer<typeof inquirySchema>;

function formatOptionalField(label: string, value?: string) {
  const normalized = value?.trim();
  return `${label}: ${normalized ? normalized : "Not provided"}`;
}

function getRequestFingerprint(headers: Record<string, unknown>) {
  const forwardedFor = headers["x-forwarded-for"];
  if (typeof forwardedFor === "string" && forwardedFor.trim()) {
    return forwardedFor.split(",")[0]?.trim() || "anonymous";
  }

  const realIp = headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim();
  }

  return "anonymous";
}

function assertRateLimitAllowed(fingerprint: string) {
  const now = Date.now();
  const current = submissionRateLimit.get(fingerprint);

  if (!current || current.resetAt <= now) {
    submissionRateLimit.set(fingerprint, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return;
  }

  if (current.count >= MAX_SUBMISSIONS_PER_WINDOW) {
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: "Too many inquiries were submitted from this device recently. Please try again shortly.",
    });
  }

  current.count += 1;
  submissionRateLimit.set(fingerprint, current);
}

async function forwardInquiryToInbox(input: InquiryInput) {
  const subjectPrefix = input.inquiryType === "booking" ? "Booking request" : "Contact inquiry";
  const subject = `InBecomingOne ${subjectPrefix} from ${input.fullName}`;

  const response = await fetch("https://formsubmit.co/ajax/inbecomingone@gmail.com", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: input.fullName,
      email: input.email,
      phone: input.phone?.trim() || undefined,
      organization: input.organization?.trim() || undefined,
      interest: input.interest,
      preferredTimeframe: input.preferredTimeframe?.trim() || undefined,
      message: input.message,
      inquiryType: input.inquiryType,
      _subject: subject,
      _template: "table",
      _captcha: "false",
      _honey: input.website?.trim() || "",
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Failed to forward inquiry email (${response.status} ${response.statusText})${detail ? `: ${detail}` : ""}`
    );
  }

  const payload = (await response.json().catch(() => ({}))) as { success?: string };
  return payload;
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  inquiry: router({
    submit: publicProcedure.input(inquirySchema).mutation(async ({ input, ctx }) => {
      if (input.website?.trim()) {
        return {
          success: true,
          notificationSent: false,
          filtered: true,
        } as const;
      }

      const headers = (ctx.req?.headers ?? {}) as Record<string, unknown>;
      const fingerprint = getRequestFingerprint(headers);
      assertRateLimitAllowed(fingerprint);

      await forwardInquiryToInbox(input);

      const notificationSent = await notifyOwner({
        title: `New InBecomingOne ${input.inquiryType} inquiry`,
        content: [
          `Name: ${input.fullName}`,
          `Email: ${input.email}`,
          formatOptionalField("Phone", input.phone),
          formatOptionalField("Organization", input.organization),
          `Interest: ${input.interest}`,
          formatOptionalField("Preferred timeframe", input.preferredTimeframe),
          `Message: ${input.message}`,
        ].join("\n"),
      });

      return {
        success: true,
        notificationSent,
        filtered: false,
      } as const;
    }),
  }),
});

export type AppRouter = typeof appRouter;
