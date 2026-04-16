import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import {
  ArrowRight,
  Building2,
  CalendarHeart,
  HandHeart,
  HeartHandshake,
  Instagram,
  Loader2,
  Mail,
  Mic2,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
  Youtube,
} from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Giveaway", href: "#giveaway" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const serviceCards = [
  {
    icon: HeartHandshake,
    title: "Marriage Coaching for Couples",
    description:
      "Private coaching experiences designed to help couples reconnect, communicate with greater clarity, and build a marriage marked by trust, intention, and resilience.",
  },
  {
    icon: Mic2,
    title: "Speaking for Retreats & Conferences",
    description:
      "Signature talks for churches, leadership gatherings, and marriage-focused events that connect purpose, partnership, and practical next steps.",
  },
  {
    icon: Building2,
    title: "Workshops for Organizations",
    description:
      "Programs for entrepreneurial, corporate, and ministry audiences exploring how a strong home foundation supports leadership, alignment, and sustainable success.",
  },
];

const testimonials = [
  {
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663558128062/aNvkEWAdtA8bB9nP3QcEVE/couple-1-dallas_63ad1b7f.jpg",
    quote:
      "James and Lawanda helped us reconnect after years of drifting apart. Their practical wisdom and genuine care transformed how we communicate and prioritize our marriage.",
    names: "Marcus & Jennifer — Dallas, Texas",
  },
  {
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663558128062/aNvkEWAdtA8bB9nP3QcEVE/couple-2-austin_f8d6d810.jpg",
    quote:
      "Their coaching gave us tools we actually use every day. We felt heard, understood, and equipped to build the marriage we both wanted.",
    names: "David & Sarah — Austin, Texas",
  },
  {
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663558128062/aNvkEWAdtA8bB9nP3QcEVE/couple-3-arkansas_1b2989d5.jpg",
    quote:
      "What struck us most was their authenticity. James and Lawanda don't just teach about marriage—they live it. That integrity made all the difference.",
    names: "Robert & Michelle — Arkansas",
  },
  {
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663558128062/aNvkEWAdtA8bB9nP3QcEVE/couple-4-california_8f766b91.jpg",
    quote:
      "As entrepreneurs, we were neglecting our marriage. Their workshop reminded us that the strongest business starts with the strongest partnership at home.",
    names: "James & Amanda — California",
  },
  {
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663558128062/aNvkEWAdtA8bB9nP3QcEVE/couple-5-nc_883eb9d1.jpg",
    quote:
      "We came in skeptical. We left transformed. Their message about intentional living and faith-centered partnership spoke directly to where we needed to grow.",
    names: "Christopher & Lisa — North Carolina",
  },
];

const bookingOptions = [
  {
    title: "Speaking Engagements",
    description:
      "Invite James and Lawanda to speak at your conference, church event, leadership summit, or relationship-focused gathering.",
  },
  {
    title: "Marriage Coaching",
    description:
      "Schedule a coaching conversation for couples who want to reconnect, grow intentionally, or strengthen their foundation.",
  },
  {
    title: "Organizational Workshops",
    description:
      "Book a tailored experience for organizations that want to support healthy leadership through stronger personal foundations.",
  },
];

const hashtags = [
  "#MarriageMatters",
  "#InBecomingOne",
  "#FaithAndFamily",
  "#RelationshipsMatter",
  "#LeadershipMatters",
  "#IntentionalLiving",
  "#PurposeDrivenLife",
];

type InquiryType = "contact" | "booking";

type FormState = {
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  interest: string;
  preferredTimeframe: string;
  message: string;
  website: string;
};

const initialForm: FormState = {
  inquiryType: "contact",
  fullName: "",
  email: "",
  phone: "",
  organization: "",
  interest: "Marriage coaching",
  preferredTimeframe: "",
  message: "",
  website: "",
};

export default function Home() {
  const giveawayLink = "https://lnkd.in/gV9mSgnX";
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(giveawayLink)}`;
  const [form, setForm] = useState<FormState>(initialForm);

  const submitInquiry = trpc.inquiry.submit.useMutation({
    onSuccess: (result) => {
      toast.success(
        result.notificationSent
          ? "Your inquiry was sent successfully."
          : "Your inquiry was sent. Owner notification will retry if needed."
      );
      setForm(initialForm);
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong while sending your inquiry.");
    },
  });

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function routeToInquiry(inquiryType: InquiryType, interest: string) {
    setForm((current) => ({ ...current, inquiryType, interest }));
    window.location.hash = "contact";
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitInquiry.mutate(form);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-white/20 bg-[color:rgba(248,244,238,0.85)] backdrop-blur-xl supports-[backdrop-filter]:bg-[color:rgba(248,244,238,0.72)]">
        <div className="container flex items-center justify-between gap-6 py-4">
          <a href="#top" className="flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-stone-800">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-lg font-semibold text-stone-900 shadow-sm">
              IO
            </span>
            <span className="font-medium">InBecomingOne</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-stone-700 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-stone-950">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button asChild className="rounded-full bg-stone-900 px-6 text-white hover:bg-stone-800">
              <a href="#booking">Book Us</a>
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(176,138,97,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(110,78,56,0.14),transparent_30%),linear-gradient(180deg,#f8f4ee_0%,#f5efe7_100%)]" />
          <div className="container relative grid gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-28">
            <div className="max-w-3xl space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-stone-700 shadow-sm">
                <Sparkles className="h-4 w-4" />
                Marriage coaching, speaking, and intentional partnership
              </div>

              <div className="space-y-6">
                <p className="text-sm font-medium uppercase tracking-[0.38em] text-stone-600">InBecomingOne</p>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-stone-950 md:text-6xl lg:text-7xl">
                  Life is too short to <span className="text-[#7b5b3f]">NOT focus</span> on the things that matter most.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-stone-700 md:text-xl">
                  James and Lawanda Jones help couples and organizations invest in the partnership that shapes everything else. InBecomingOne exists to cultivate marriages marked by strength, intention, warmth, and lasting alignment.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg" className="rounded-full bg-stone-900 px-7 text-white hover:bg-stone-800">
                  <a href="#booking">Book Us</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-stone-300 bg-white/80 px-7 text-stone-900 hover:bg-stone-100">
                  <a href="#contact">Join the Community</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-stone-300 bg-white/80 px-7 text-stone-900 hover:bg-stone-100">
                  <a href="#services">Work With Us</a>
                </Button>
              </div>

              <div className="grid gap-4 pt-4 text-sm text-stone-700 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-[0_18px_50px_rgba(77,56,35,0.08)]">
                  <p className="text-2xl font-semibold text-stone-950">Couples</p>
                  <p className="mt-2 leading-7">Coaching that helps relationships grow deeper, steadier, and more intentional.</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-[0_18px_50px_rgba(77,56,35,0.08)]">
                  <p className="text-2xl font-semibold text-stone-950">Organizations</p>
                  <p className="mt-2 leading-7">Speaking and workshops that connect leadership with life at home.</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-[0_18px_50px_rgba(77,56,35,0.08)]">
                  <p className="text-2xl font-semibold text-stone-950">Community</p>
                  <p className="mt-2 leading-7">A thoughtful invitation to stop putting “us” on the back burner.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-10 hidden h-28 w-28 rounded-full bg-[#a47b56]/20 blur-3xl lg:block" />
              <div className="absolute -bottom-6 right-4 hidden h-32 w-32 rounded-full bg-[#6f4f38]/15 blur-3xl lg:block" />
              <div className="relative rounded-[2rem] border border-white/70 bg-white/70 p-4 shadow-[0_30px_80px_rgba(77,56,35,0.14)] backdrop-blur">
                <img
                  src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1400&q=80"
                  alt="A married couple sharing a meaningful moment together"
                  className="h-[520px] w-full rounded-[1.5rem] object-cover"
                />
                <div className="absolute inset-x-10 bottom-10 rounded-[1.6rem] border border-white/60 bg-[color:rgba(53,38,28,0.72)] p-6 text-white shadow-xl backdrop-blur-md">
                  <p className="text-sm uppercase tracking-[0.24em] text-stone-200">The heart of InBecomingOne</p>
                  <p className="mt-3 text-lg leading-8 text-stone-100">
                    Strong partnerships do not begin in boardrooms. They begin at home, in the daily choice to build a marriage that lasts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#fcfaf7] py-24">
          <div className="container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="space-y-5">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-[#8d6a4a]">About James and Lawanda Jones</p>
              <h2 className="text-4xl font-semibold leading-tight text-stone-950 md:text-5xl">
                Entrepreneurs, builders, investors, and authors with a marriage-centered mission.
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-8 text-stone-700">
              <p>
                James and Lawanda Jones have spent years building businesses, chasing meaningful goals, and pouring into the work around them. Through InBecomingOne, they bring that same intentionality back to the partnership that shapes every other part of life.
              </p>
              <p>
                Their work is rooted in a simple conviction: strong partnerships do not happen by accident. They are formed through clarity, commitment, and the willingness to invest in what matters most. InBecomingOne exists to help couples strengthen that foundation and to help organizations champion leadership that begins at home.
              </p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm">
                  <Users className="h-8 w-8 text-[#8d6a4a]" />
                  <p className="mt-4 text-xl font-semibold text-stone-950">For couples</p>
                  <p className="mt-2 text-base leading-7 text-stone-700">
                    Support for reconnection, intentional growth, and marriages built to last.
                  </p>
                </div>
                <div className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm">
                  <ShieldCheck className="h-8 w-8 text-[#8d6a4a]" />
                  <p className="mt-4 text-xl font-semibold text-stone-950">For leaders</p>
                  <p className="mt-2 text-base leading-7 text-stone-700">
                    Conversations that connect personal alignment, family strength, and public impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-24">
          <div className="container space-y-12">
            <div className="max-w-3xl space-y-5">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-[#8d6a4a]">Coaching and speaking</p>
              <h2 className="text-4xl font-semibold leading-tight text-stone-950 md:text-5xl">
                Practical guidance for couples and compelling experiences for organizations.
              </h2>
              <p className="text-lg leading-8 text-stone-700">
                InBecomingOne serves both personal and professional audiences with coaching, speaking, and workshop experiences grounded in faith, intention, and whole-life leadership.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {serviceCards.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="group rounded-[2rem] border border-stone-200 bg-[linear-gradient(180deg,#ffffff_0%,#f9f5ef_100%)] p-8 shadow-[0_18px_50px_rgba(77,56,35,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(77,56,35,0.12)]"
                  >
                    <div className="inline-flex rounded-2xl bg-stone-900 p-3 text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold text-stone-950">{service.title}</h3>
                    <p className="mt-4 text-base leading-8 text-stone-700">{service.description}</p>
                    <button
                      type="button"
                      onClick={() => routeToInquiry(service.title === "Marriage Coaching for Couples" ? "booking" : "booking", service.title)}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#7b5b3f]"
                    >
                      Explore booking options
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="giveaway" className="bg-[#2f2218] py-24 text-white">
          <div className="container grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-[#dfc5aa]">Current retreat opportunity</p>
              <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
                Enter to win a FamilyLife Weekend to Remember retreat.
              </h2>
              <p className="text-lg leading-8 text-stone-200">
                For couples who feel the pull to reconnect, grow, or simply become intentional again, this is an invitation to step away and invest in what truly matters.
              </p>
              <p className="rounded-3xl border border-white/10 bg-white/5 p-5 text-base leading-7 text-stone-200">
                Follow <span className="font-semibold text-white">@InBecomingOne</span> on Instagram or YouTube, then use the button or QR code below to access the official entry page.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg" className="rounded-full bg-white px-7 text-stone-950 hover:bg-stone-100">
                  <a href={giveawayLink} target="_blank" rel="noreferrer">
                    Enter the giveaway
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-white/30 bg-transparent px-7 text-white hover:bg-white/10">
                  <a href="https://www.instagram.com/InBecomingOne" target="_blank" rel="noreferrer">
                    Follow on Instagram
                  </a>
                </Button>
              </div>
              <p className="text-sm leading-7 text-stone-300">
                Giveaways are not always active. Please check the current promotion details before sharing or entering.
              </p>
            </div>

            <div className="justify-self-center rounded-[2rem] border border-white/10 bg-white/95 p-6 text-stone-900 shadow-[0_30px_80px_rgba(0,0,0,0.22)]">
              <img
                src={qrCodeUrl}
                alt="QR code linking to the FamilyLife Weekend to Remember giveaway entry page"
                className="h-[280px] w-[280px] rounded-[1.5rem] bg-white object-cover"
              />
              <div className="mt-5 space-y-3 text-center">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-stone-500">Scan to enter</p>
                <a
                  href={giveawayLink}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-lg font-semibold text-stone-950 transition hover:text-[#7b5b3f]"
                >
                  https://lnkd.in/gV9mSgnX
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="bg-[#fcfaf7] py-24">
          <div className="container space-y-12">
            <div className="max-w-3xl space-y-5">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-[#8d6a4a]">Testimonials</p>
              <h2 className="text-4xl font-semibold leading-tight text-stone-950 md:text-5xl">
                Stories that reflect renewal, encouragement, and practical transformation.
              </h2>
              <p className="text-lg leading-8 text-stone-700">
                The section below previews how approved client stories and couple photos can be presented with warmth, clarity, and visual polish.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {testimonials.map((item, index) => (
                <article key={`${item.quote}-${index}`} className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-[0_18px_50px_rgba(77,56,35,0.08)]">
                  <img src={item.image} alt={item.names} className="h-72 w-full object-cover" />
                  <div className="space-y-5 p-7">
                    <Quote className="h-8 w-8 text-[#8d6a4a]" />
                    <p className="text-base leading-8 text-stone-700">“{item.quote}”</p>
                    <p className="text-sm font-medium uppercase tracking-[0.22em] text-stone-500">{item.names}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="py-24">
          <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-5">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-[#8d6a4a]">Booking</p>
              <h2 className="text-4xl font-semibold leading-tight text-stone-950 md:text-5xl">
                Book James and Lawanda for conversations that serve couples and inspire audiences.
              </h2>
              <p className="text-lg leading-8 text-stone-700">
                Whether you are planning a speaking engagement, a workshop, or a coaching experience, InBecomingOne offers a warm and professional next step for meaningful collaboration.
              </p>
            </div>

            <div className="grid gap-5">
              {bookingOptions.map((option, index) => (
                <article key={option.title} className="rounded-[1.75rem] border border-stone-200 bg-[linear-gradient(180deg,#ffffff_0%,#faf6f1_100%)] p-7 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-stone-500">0{index + 1}</p>
                      <h3 className="mt-2 text-2xl font-semibold text-stone-950">{option.title}</h3>
                    </div>
                    <CalendarHeart className="mt-1 h-7 w-7 text-[#8d6a4a]" />
                  </div>
                  <p className="mt-4 text-base leading-8 text-stone-700">{option.description}</p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-6 rounded-full border-stone-300 bg-white px-5 text-stone-900 hover:bg-stone-100"
                    onClick={() => routeToInquiry("booking", option.title)}
                  >
                    Request this service
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[linear-gradient(180deg,#f3ece4_0%,#f8f4ee_100%)] py-24">
          <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="space-y-5">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-[#8d6a4a]">Contact and community</p>
              <h2 className="text-4xl font-semibold leading-tight text-stone-950 md:text-5xl">
                Begin the conversation with InBecomingOne.
              </h2>
              <p className="text-lg leading-8 text-stone-700">
                Share your goals, ask about availability, or take the next step toward coaching, speaking, or collaboration. Inquiries are routed to <span className="font-semibold text-stone-950">inbecomingone@gmail.com</span> and also trigger an owner notification.
              </p>
              <div className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 text-stone-900">
                  <Mail className="h-5 w-5 text-[#8d6a4a]" />
                  <a href="mailto:inbecomingone@gmail.com" className="text-base font-medium hover:text-[#7b5b3f]">
                    inbecomingone@gmail.com
                  </a>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://www.instagram.com/InBecomingOne"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition hover:border-stone-900 hover:text-stone-950"
                  >
                    <Instagram className="h-4 w-4" /> @InBecomingOne
                  </a>
                  <a
                    href="https://www.youtube.com/@InBecomingOne"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition hover:border-stone-900 hover:text-stone-950"
                  >
                    <Youtube className="h-4 w-4" /> @InBecomingOne
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-[0_24px_70px_rgba(77,56,35,0.12)] backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <HandHeart className="h-6 w-6 text-[#8d6a4a]" />
                <p className="text-lg font-semibold text-stone-950">Contact and booking form</p>
              </div>
              <p className="mt-4 text-base leading-8 text-stone-700">
                Use the form below to ask a question, request coaching, or inquire about speaking availability.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={form.website}
                  onChange={(event) => updateField("website", event.target.value)}
                  className="hidden"
                  name="website"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium text-stone-800">
                    Inquiry type
                    <select
                      value={form.inquiryType}
                      onChange={(event) => updateField("inquiryType", event.target.value as InquiryType)}
                      className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base font-normal text-stone-900 outline-none transition focus:border-stone-700 focus:ring-2 focus:ring-stone-200"
                    >
                      <option value="contact">General contact</option>
                      <option value="booking">Booking request</option>
                    </select>
                  </label>
                  <label className="space-y-2 text-sm font-medium text-stone-800">
                    Area of interest
                    <select
                      value={form.interest}
                      onChange={(event) => updateField("interest", event.target.value)}
                      className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base font-normal text-stone-900 outline-none transition focus:border-stone-700 focus:ring-2 focus:ring-stone-200"
                    >
                      <option>Marriage coaching</option>
                      <option>Speaking engagement</option>
                      <option>Organizational workshop</option>
                      <option>Community partnership</option>
                      <option>General inquiry</option>
                    </select>
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium text-stone-800">
                    Full name
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(event) => updateField("fullName", event.target.value)}
                      className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base font-normal text-stone-900 outline-none transition focus:border-stone-700 focus:ring-2 focus:ring-stone-200"
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="space-y-2 text-sm font-medium text-stone-800">
                    Email address
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base font-normal text-stone-900 outline-none transition focus:border-stone-700 focus:ring-2 focus:ring-stone-200"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium text-stone-800">
                    Phone number
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(event) => updateField("phone", event.target.value)}
                      className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base font-normal text-stone-900 outline-none transition focus:border-stone-700 focus:ring-2 focus:ring-stone-200"
                      placeholder="Optional"
                    />
                  </label>
                  <label className="space-y-2 text-sm font-medium text-stone-800">
                    Organization
                    <input
                      type="text"
                      value={form.organization}
                      onChange={(event) => updateField("organization", event.target.value)}
                      className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base font-normal text-stone-900 outline-none transition focus:border-stone-700 focus:ring-2 focus:ring-stone-200"
                      placeholder="Optional"
                    />
                  </label>
                </div>

                <label className="space-y-2 text-sm font-medium text-stone-800">
                  Preferred timeframe
                  <input
                    type="text"
                    value={form.preferredTimeframe}
                    onChange={(event) => updateField("preferredTimeframe", event.target.value)}
                    className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-base font-normal text-stone-900 outline-none transition focus:border-stone-700 focus:ring-2 focus:ring-stone-200"
                    placeholder="For example: Next month, Q3 retreat, or Flexible"
                  />
                </label>

                <label className="space-y-2 text-sm font-medium text-stone-800">
                  Message
                  <textarea
                    required
                    value={form.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    rows={6}
                    className="w-full rounded-[1.5rem] border border-stone-300 bg-white px-4 py-3 text-base font-normal text-stone-900 outline-none transition focus:border-stone-700 focus:ring-2 focus:ring-stone-200"
                    placeholder="Tell James and Lawanda a little about your goals, event, or the support you are seeking."
                  />
                </label>

                <Button type="submit" size="lg" disabled={submitInquiry.isPending} className="rounded-full bg-stone-900 px-7 text-white hover:bg-stone-800">
                  {submitInquiry.isPending ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending inquiry
                    </span>
                  ) : (
                    "Send inquiry"
                  )}
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-[#f8f4ee] py-10">
        <div className="container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">InBecomingOne</p>
            <p className="max-w-2xl text-base leading-8 text-stone-700">
              An elegant online presence for James and Lawanda Jones, created to support couples and organizations seeking marriage coaching, speaking, and intentional partnership.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-stone-600">
              {hashtags.map((tag) => (
                <span key={tag} className="rounded-full border border-stone-300 bg-white px-4 py-2">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 text-sm text-stone-700 lg:text-right">
            <a href="mailto:inbecomingone@gmail.com" className="block font-medium text-stone-950 hover:text-[#7b5b3f]">
              inbecomingone@gmail.com
            </a>
            <a href="https://www.instagram.com/InBecomingOne" target="_blank" rel="noreferrer" className="block hover:text-stone-950">
              Instagram: @InBecomingOne
            </a>
            <a href="https://www.youtube.com/@InBecomingOne" target="_blank" rel="noreferrer" className="block hover:text-stone-950">
              YouTube: @InBecomingOne
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
