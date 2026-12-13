import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Bell,
  BookOpen,
  Building2,
  CalendarClock,
  Camera,
  Check,
  ClipboardList,
  CloudRain,
  FileCheck2,
  HeartPulse,
  Landmark,
  Mail,
  MapPin,
  MessageSquare,
  Mic,
  Phone,
  Pill,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Sun,
  ThermometerSun,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

/**
 * Easy-to-swap landing page image slots.
 * Replace `hero` with your `image1` file path when ready.
 */
const LANDING_IMAGES = {
  hero: {
    src: "/images/taraba-cattle-herd.webp",
    alt: "Livestock farmers and veterinary officer with cattle herd in Nigeria",
    slotLabel: "Hero image slot (image1)",
  },
  poultryRecords: {
    src: "/images/nigerian-poultry-house.jpg",
    alt: "Chickens and feeders inside a Nigerian poultry house",
  },
  poultryFarm: {
    src: "/images/nigerian-poultry-uyo.jpg",
    alt: "Broiler chickens at a poultry farm in Nigeria",
  },
  healthAssistant: {
    src: "/images/vet-cattle-care.webp",
    alt: "Veterinary officer and farmer checking a young cow together",
  },
  cattleTracker: {
    src: "/images/cattletracker.jpeg",
    alt: "Cow wearing the L-PRES hardware tracking collar device",
  },
};

const livestockTypes = [
  "Cattle",
  "Poultry",
  "Goats",
  "Sheep",
  "Other livestock",
];

const farmerProblems = [
  {
    title: "Lost paper records",
    detail:
      "Notebooks get lost, wet, or torn. Without clear records, it is hard to remember vaccination dates, feed costs, or which animals are doing well.",
    icon: ClipboardList,
  },
  {
    title: "Late health help",
    detail:
      "When an animal falls sick, farmers may not know what the signs mean or how urgent it is until the problem spreads to other animals.",
    icon: HeartPulse,
  },
  {
    title: "Unsafe medicine use",
    detail:
      "Using the wrong antibiotic or selling milk, eggs, or meat too soon after treatment can harm animals, waste money, and make food unsafe.",
    icon: Pill,
  },
  {
    title: "Hard-to-reach advice & support",
    detail:
      "Many farmers do not have an easy way to reach extension officers, check weather warnings, or find where to apply for livestock insurance.",
    icon: MessageSquare,
  },
];

const recordItems = [
  "Farm profile & location",
  "Animal ID & herd count",
  "Feeding & water logs",
  "Vaccination dates",
  "Breeding & births",
  "Sickness & treatment history",
  "Eggs, milk & weight records",
  "Farm spending & daily tasks",
];

const healthSteps = [
  {
    step: "01",
    title: "Speak or tap symptoms",
    detail: "Use your voice instead of typing long text, or pick from simple symptom choices.",
    icon: Mic,
  },
  {
    step: "02",
    title: "Add a photo if you have one",
    detail: "Take or upload a clear picture of the animal to give extra context.",
    icon: Camera,
  },
  {
    step: "03",
    title: "Answer simple follow-up questions",
    detail: "The assistant asks easy yes/no or short questions to understand what is happening.",
    icon: MessageSquare,
  },
  {
    step: "04",
    title: "Get risk alerts & send to a vet",
    detail: "See possible warning signs, safe next steps, and send the report straight to a veterinary officer.",
    icon: Stethoscope,
  },
];

const drugTrackingPoints = [
  "Drug name and reason for use",
  "Dosage given and treatment dates",
  "Veterinary prescription reference",
  "Safe waiting period (withdrawal) before selling milk, meat, or eggs",
  "Reminders so doses are not missed",
  "Alerts when medication records are incomplete",
];

const connectedFlow = [
  {
    step: "1",
    title: "Farmer notices a sick animal",
    detail: "The farmer opens the AI Health Assistant and reports the signs by voice or simple taps.",
    tag: "AI Health Assistant",
  },
  {
    step: "2",
    title: "Linked to the animal's record",
    detail: "L-PRES connects the health report with the animal's past vaccinations, feed, and farm history.",
    tag: "Smart Farm Records",
  },
  {
    step: "3",
    title: "Vet reviews & gives guidance",
    detail: "A veterinary officer sees the full picture and advises on safe care or treatment.",
    tag: "Vet & Extension Network",
  },
  {
    step: "4",
    title: "Treatment is logged safely",
    detail: "The farmer records the medicine, dose, and safe waiting period so the herd history stays complete.",
    tag: "Drug Management",
  },
];

const audienceGroups = [
  {
    title: "Smallholder farmers",
    detail: "Keep simple records, spot health risks early, and get clear guidance without needing complex tools.",
    icon: Sprout,
  },
  {
    title: "Commercial livestock farms",
    detail: "Track large herds or flocks, manage staff activities, monitor medicine use, and reduce losses.",
    icon: Building2,
  },
  {
    title: "Livestock owners",
    detail: "Know your animal count, health history, and movement alerts from one organized place.",
    icon: Users,
  },
  {
    title: "Veterinarians",
    detail: "Receive clearer symptom reports, animal histories, and medicine logs before visiting a farm.",
    icon: Stethoscope,
  },
  {
    title: "Agricultural extension officers",
    detail: "Share verified farming tips, outbreak warnings, and seasonal advice directly with farmers.",
    icon: BadgeCheck,
  },
  {
    title: "Agricultural organisations",
    detail: "Support farmer groups with better data, training updates, and organized farm profiles.",
    icon: BookOpen,
  },
  {
    title: "Livestock insurance providers",
    detail: "Connect with farmers who keep clear, verifiable farm and health records.",
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: "What is L-PRES?",
    answer:
      "L-PRES is one connected platform that helps livestock farmers keep farm records, check animal health risks early, track medicines safely, reach extension officers, monitor animal movement, find insurance information, and see weather alerts.",
  },
  {
    question: "Which animals does L-PRES support?",
    answer:
      "L-PRES supports cattle, poultry, goats, sheep, and other livestock.",
  },
  {
    question: "Do I need to be good at typing to use L-PRES?",
    answer:
      "No. L-PRES is designed to be simple to read and use. The AI health assistant is being built with voice reporting and easy tap-to-choose options so farmers do not have to type long stories.",
  },
  {
    question: "Does the AI assistant diagnose diseases or prescribe drugs?",
    answer:
      "No. The AI assistant helps spot possible health risks and warning signs early, gives safe precautionary tips, and helps you send a report to a qualified veterinary officer. It does not replace a vet or prescribe antibiotics.",
  },
  {
    question: "Is the cattle tracker a continuous GPS tracker?",
    answer:
      "No. Our hardware device monitors animals when they pass through a set monitoring point or boundary and sends movement alerts to the farmer. It is built for gate and boundary monitoring, not continuous real-time GPS map tracking.",
  },
  {
    question: "Are all seven features live right now?",
    answer:
      "Farm record management is available today. Other features—including the AI health assistant, extension network, hardware tracking, insurance resource centre, and weather alerts—are in active development or planned integration, as clearly marked on this page.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfbf8] text-[#20291f]">
      <PublicHeader />

      {/* 1. HERO SECTION */}
      <section className="px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#edf1e8] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.14em] text-[#4b6749]">
                <Sprout size={14} /> One connected livestock platform
              </p>
              <h1 className="mt-5 font-serif text-[2.45rem] font-medium leading-[1.04] tracking-[-.04em] sm:text-5xl lg:text-[3.7rem]">
                Manage your livestock, spot health risks early, and protect your farm.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#5e695d] sm:text-lg">
                L-PRES brings farm records, early health checks, safe medicine tracking, extension advice, animal movement alerts, insurance info, and weather updates into one simple place.
              </p>

              {/* Livestock categories */}
              <div className="mt-6 flex flex-wrap gap-2">
                {livestockTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full bg-[#f0f2ec] px-3.5 py-1.5 text-xs font-semibold text-[#3c4e3e]"
                  >
                    {type}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/register"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#244b35] px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#193d2b]"
                >
                  Create your farm account <ArrowRight size={16} />
                </Link>
                <Link
                  href="#features"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#eef2e9] px-6 py-3 text-sm font-semibold text-[#2d4631] transition-colors hover:bg-[#e3eadc]"
                >
                  See the 7 features <ArrowDown size={15} />
                </Link>
              </div>
              <p className="mt-3 text-xs text-[#6e796d]">
                Simple to start. Built for farmers, vets, and agricultural teams.
              </p>
            </div>

            {/* Hero Image Slot (image1) */}
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.8rem] bg-[#e5ebe0] shadow-[0_28px_60px_-38px_rgba(23,44,27,.45)]">
                <Image
                  src={LANDING_IMAGES.hero.src}
                  alt={LANDING_IMAGES.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#182c1f]/55 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/95 p-3.5 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-5 sm:p-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#547253]">
                      Built for real farms
                    </p>
                    <p className="mt-0.5 font-serif text-base font-medium text-[#20291f] sm:text-lg">
                      Clear records. Healthier herds. Fewer losses.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8efe2] px-3 py-1.5 text-[11px] font-semibold text-[#244a35]">
                    <Mic size={13} /> Voice-ready design
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick 4-point trust bar */}
          <div className="mt-10 grid grid-cols-2 gap-3 rounded-[1.4rem] bg-[#f1f2ec] p-4 sm:grid-cols-4 sm:gap-4 sm:p-5">
            {[
              { label: "Farm records", sub: "Available now", icon: ClipboardList },
              { label: "Voice health checks", sub: "In development", icon: Mic },
              { label: "Hardware security", sub: "Device prototype", icon: Radio },
              { label: "Weather & insurance", sub: "Planned links", icon: ShieldCheck },
            ].map(({ label, sub, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl bg-white/80 px-3.5 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e7efe1] text-[#244a35]">
                  <Icon size={17} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#243226] sm:text-sm">{label}</p>
                  <p className="text-[11px] text-[#6b766a]">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PROBLEMS L-PRES SOLVES */}
      <section className="bg-[#f1f2f0] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#5c795d]">
                Why L-PRES exists
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.08] tracking-[-.03em] sm:text-5xl">
                Common problems farmers face every day.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#657064] sm:text-base">
                Losing animals or money often starts with missing information or slow help. L-PRES is built to solve these everyday challenges.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {farmerProblems.map(({ title, detail, icon: Icon }, index) => (
              <ScrollReveal key={title} delay={index * 70}>
                <article className="flex h-full flex-col justify-between rounded-[1.4rem] bg-white p-5 sm:p-6">
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#edf2e8] text-[#244a35]">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-medium text-[#20291f]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#657064]">{detail}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTRODUCTION TO THE 7 FEATURES */}
      <section id="features" className="scroll-mt-24 px-5 pt-14 sm:px-8 sm:pt-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#5c795d]">
                What L-PRES does
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-[-.03em] sm:text-5xl">
                Seven tools working together for your farm.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#657064] sm:text-base">
                Instead of using separate apps or paper books, L-PRES connects all parts of livestock farming in one clear platform.
              </p>
            </div>
          </ScrollReveal>

          {/* FEATURE 1: SMART FARM RECORD MANAGEMENT */}
          <div className="mt-12 grid items-center gap-8 rounded-[1.8rem] bg-[#f1f2ec] p-6 sm:p-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <ScrollReveal>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#244b35] px-3 py-1 text-[11px] font-bold uppercase tracking-[.12em] text-white">
                    Feature 01
                  </span>
                  <span className="rounded-full bg-[#d8e7cc] px-3 py-1 text-[11px] font-semibold text-[#244a35]">
                    Available
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium sm:text-4xl">
                  Smart Farm Record Management
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5d685c] sm:text-base">
                  Replace scattered notebooks with one clean digital farm book. Keep track of cattle, poultry, goats, sheep, and other livestock so you always know how your farm is doing.
                </p>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {recordItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-xs font-medium text-[#2d3b2f] sm:text-sm"
                    >
                      <Check size={15} className="shrink-0 text-[#496b50]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-5 text-[#667265] sm:text-sm">
                  When your records are clear, it is easier to spot rising feed costs, remember vaccines, and make smart farm choices.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.3rem] bg-[#dfe5d9] sm:col-span-2">
                  <Image
                    src={LANDING_IMAGES.poultryRecords.src}
                    alt={LANDING_IMAGES.poultryRecords.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.3rem] bg-[#dfe5d9]">
                  <Image
                    src={LANDING_IMAGES.poultryFarm.src}
                    alt={LANDING_IMAGES.poultryFarm.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 21vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-[1.3rem] bg-[#244b35] p-5 text-white">
                  <ClipboardList size={22} className="text-[#d6e5c8]" />
                  <div className="mt-4">
                    <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#c7d9bc]">
                      All livestock
                    </p>
                    <p className="mt-1 font-serif text-lg leading-snug">
                      One record system for birds, cattle, goats, and sheep.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FEATURE 2: AI-POWERED LIVESTOCK HEALTH ASSISTANT */}
      <section className="px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-7xl rounded-[1.8rem] bg-[#203f2d] p-6 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
            <ScrollReveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-[#2c4f38]">
                <Image
                  src={LANDING_IMAGES.healthAssistant.src}
                  alt={LANDING_IMAGES.healthAssistant.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13261b]/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/95 p-3.5 text-[#20291f]">
                  <p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#4b6749]">
                    Voice + Simple Questions + Photo
                  </p>
                  <p className="mt-1 text-xs font-medium sm:text-sm">
                    Combines what you say, what you select, and any photo you share to flag possible risks early.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[.12em] text-[#d9e7cd]">
                    Feature 02
                  </span>
                  <span className="rounded-full bg-[#d8e7cc] px-3 py-1 text-[11px] font-semibold text-[#244a35]">
                    In development
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium sm:text-4xl">
                  AI-Powered Livestock Health Assistant
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#dce6d7]/90 sm:text-base">
                  Spot possible animal health problems earlier without having to type long descriptions. Speak in your own words, tap simple symptom options, and add a photo when you have one.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {healthSteps.map(({ step, title, detail, icon: Icon }) => (
                    <div key={step} className="rounded-2xl bg-white/10 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-[.14em] text-[#c3d8b5]">
                          STEP {step}
                        </span>
                        <Icon size={16} className="text-[#d6e5c8]" />
                      </div>
                      <h4 className="mt-2 font-serif text-lg font-medium">{title}</h4>
                      <p className="mt-1 text-xs leading-5 text-white/80">{detail}</p>
                    </div>
                  ))}
                </div>

                {/* Safety notice */}
                <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#162d1f] p-4 text-xs leading-5 text-[#e1ebdc]">
                  <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#e6c47a]" />
                  <p>
                    <strong className="font-semibold text-white">Safety note:</strong> The AI assistant does not diagnose diseases on its own and never prescribes medicine. It flags possible risks, shares safe precautionary steps, and sends urgent cases to a veterinary officer.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FEATURE 3 & FEATURE 4 */}
      <section className="px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          {/* FEATURE 3: RESPONSIBLE ANTIBIOTIC & DRUG MANAGEMENT */}
          <ScrollReveal>
            <article className="flex h-full flex-col justify-between rounded-[1.8rem] bg-[#ece6d9] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#244b35] px-3 py-1 text-[11px] font-bold uppercase tracking-[.12em] text-white">
                    Feature 03
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#38523b]">
                    Designed to support
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#20291f] sm:text-3xl">
                  Responsible Antibiotic and Drug Management
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#586055]">
                  Using medicines the wrong way can make germs harder to treat, cause treatment to fail, and make milk, eggs, or meat unsafe. L-PRES helps you keep clean medicine records and follow safe waiting times.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {drugTrackingPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl bg-white/80 px-3.5 py-2.5 text-xs font-medium text-[#2b382d] sm:text-sm"
                    >
                      <Pill size={15} className="mt-0.5 shrink-0 text-[#496b50]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl bg-white p-4 text-xs leading-5 text-[#586257]">
                <strong className="font-semibold text-[#244a35]">Responsible care first:</strong> L-PRES alerts you when a medicine record is incomplete and reminds you to ask a vet. The AI never prescribes antibiotics.
              </div>
            </article>
          </ScrollReveal>

          {/* FEATURE 4: AGRICULTURAL INFORMATION & EXTENSION NETWORK */}
          <ScrollReveal delay={90}>
            <article className="flex h-full flex-col justify-between rounded-[1.8rem] bg-[#e8eddf] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#244b35] px-3 py-1 text-[11px] font-bold uppercase tracking-[.12em] text-white">
                    Feature 04
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#38523b]">
                    In development
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#20291f] sm:text-3xl">
                  Agricultural Information and Extension Network
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#586257]">
                  A shared space where farmers and agricultural extension officers can talk, ask questions, and share important updates. Verified officer advice is clearly marked so you know who is speaking.
                </p>

                {/* Visual distinction mockup */}
                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl bg-white p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#244b35] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-white">
                        <BadgeCheck size={12} /> Verified Extension Officer
                      </span>
                      <span className="text-[11px] text-[#778174]">Official Alert</span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-[#303b31] sm:text-sm">
                      Disease outbreak alerts, vaccination campaigns, and trusted farming guides published directly by verified officers.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/75 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2e9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-[#48624a]">
                        <Users size={12} /> Farmer Community Post
                      </span>
                      <span className="text-[11px] text-[#778174]">Discussion</span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-[#586257] sm:text-sm">
                      Farmers ask everyday questions, share feed or housing experiences, and learn from other livestock owners.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5 text-xs font-semibold text-[#355139]">
                <Bell size={16} /> Reduces the gap between farmers and agricultural professionals.
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* FEATURE 5: LIVESTOCK SECURITY AND HARDWARE-BASED CATTLE TRACKING */}
      <section className="px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-7xl rounded-[1.8rem] bg-[#f1f2ec] p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-12">
            <ScrollReveal>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#244b35] px-3 py-1 text-[11px] font-bold uppercase tracking-[.12em] text-white">
                    Feature 05
                  </span>
                  <span className="rounded-full bg-[#d8e7cc] px-3 py-1 text-[11px] font-semibold text-[#244a35]">
                    In development · Hardware device
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#20291f] sm:text-4xl">
                  Livestock Security and Hardware-Based Cattle Tracking
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5d685c] sm:text-base">
                  Protect your cattle from straying or unexpected movement. Our hardware device monitors animals as they pass through a set gate, grazing path, or farm boundary and sends an alert to the farmer.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: "Boundary & gate detection",
                      detail: "Know when an animal crosses a set monitoring point.",
                      icon: Radio,
                    },
                    {
                      title: "Instant movement alerts",
                      detail: "Receive notifications when unexpected movement happens.",
                      icon: Bell,
                    },
                    {
                      title: "Animal ID & history",
                      detail: "Match movement events to animal IDs where supported.",
                      icon: FileCheck2,
                    },
                    {
                      title: "Security incident logs",
                      detail: "Record missing animal or security reports quickly.",
                      icon: ShieldAlert,
                    },
                  ].map(({ title, detail, icon: Icon }) => (
                    <div key={title} className="rounded-2xl bg-white p-4">
                      <Icon size={17} className="text-[#244a35]" />
                      <h4 className="mt-2 font-serif text-base font-medium text-[#20291f]">{title}</h4>
                      <p className="mt-1 text-xs leading-5 text-[#667165]">{detail}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs leading-5 text-[#626e61]">
                  Note: This device detects movement at defined monitoring points and boundaries. It is not advertised as continuous real-time GPS map tracking.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="overflow-hidden rounded-[1.5rem] bg-white p-3 shadow-[0_24px_50px_-34px_rgba(23,44,27,.35)]">
                <div className="relative aspect-square w-full overflow-hidden rounded-[1.15rem] bg-[#e5ebe0]">
                  <Image
                    src={LANDING_IMAGES.cattleTracker.src}
                    alt={LANDING_IMAGES.cattleTracker.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="px-2 pb-1 pt-3">
                  <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#547253]">
                    Hardware prototype photo
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#495549] sm:text-sm">
                    Actual cattle tracking collar device designed to detect boundary crossings and send movement alerts.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FEATURE 6 & FEATURE 7 */}
      <section className="px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          {/* FEATURE 6: LIVESTOCK INSURANCE & SUPPORT RESOURCE CENTRE */}
          <ScrollReveal>
            <article className="flex h-full flex-col justify-between rounded-[1.8rem] bg-[#244b35] p-6 text-white sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[.12em] text-[#d9e7cd]">
                    Feature 06
                  </span>
                  <span className="rounded-full bg-[#d8e7cc] px-3 py-1 text-[11px] font-semibold text-[#244a35]">
                    Planned integration
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium sm:text-3xl">
                  Livestock Insurance and Support Resource Centre
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#e0eadb]/90">
                  We do not just say insurance is important—we show you where and how to get it. Find clear guides on available livestock insurance providers, what you need to apply, and how to contact them.
                </p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {[
                    "List of livestock insurance providers",
                    "Step-by-step registration guides",
                    "Required farm & ID documents",
                    "Official websites, phones & helplines",
                    "Simple insurance education",
                    "Where to get local help",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white/95"
                    >
                      <Landmark size={14} className="shrink-0 text-[#d8e7cc]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-[#1a3827] p-4 text-xs leading-5 text-[#d8e5d0]">
                <strong className="font-semibold text-white">Clear &amp; honest:</strong> L-PRES is an information and access guide, not an insurance company. Providers make all coverage decisions.
              </div>
            </article>
          </ScrollReveal>

          {/* FEATURE 7: WEATHER INTELLIGENCE & AGRICULTURAL ALERTS */}
          <ScrollReveal delay={90}>
            <article className="flex h-full flex-col justify-between rounded-[1.8rem] bg-[#eef3eb] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#244b35] px-3 py-1 text-[11px] font-bold uppercase tracking-[.12em] text-white">
                    Feature 07
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#38523b]">
                    Planned integration
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#20291f] sm:text-3xl">
                  Weather Intelligence and Agricultural Alerts
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#586257]">
                  Rain, heat, and dry seasons affect animal health, water, and feed. L-PRES is designed to share local weather forecasts and practical steps to prepare your farm.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: "Local weather forecast",
                      detail: "Updates matched to your farm's area.",
                      icon: Sun,
                    },
                    {
                      title: "Rainfall & water planning",
                      detail: "Prepare drainage, roofs, and water storage.",
                      icon: CloudRain,
                    },
                    {
                      title: "Heat & temperature alerts",
                      detail: "Spot heat stress days for poultry and cattle early.",
                      icon: ThermometerSun,
                    },
                    {
                      title: "Practical farm tips",
                      detail: "Simple steps for shelter, feeding, and animal care.",
                      icon: CalendarClock,
                    },
                  ].map(({ title, detail, icon: Icon }) => (
                    <div key={title} className="rounded-2xl bg-white p-4">
                      <Icon size={17} className="text-[#244a35]" />
                      <h4 className="mt-2 font-serif text-base font-medium text-[#20291f]">{title}</h4>
                      <p className="mt-1 text-xs leading-5 text-[#667165]">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white/80 p-4 text-xs leading-5 text-[#586257]">
                <strong className="font-semibold text-[#244a35]">Future weather integration:</strong> Live local weather data will be connected through a trusted weather service. No fake weather numbers are shown here.
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* HOW THE 7 FEATURES WORK TOGETHER */}
      <section id="how-it-connects" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#203f2d] px-6 py-12 text-white sm:px-10 sm:py-16">
          <ScrollReveal className="max-w-2xl">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#c3d5b6]">
                One connected system
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.08] tracking-[-.03em] sm:text-5xl">
                How all parts of L-PRES work together.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#e0e8dc]/85 sm:text-base">
                L-PRES is not seven separate tools. Each part shares helpful information with the rest so your farm stays safe and organized.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {connectedFlow.map(({ step, title, detail, tag }, index) => (
              <ScrollReveal key={step} delay={index * 75}>
                <div className="flex h-full flex-col justify-between rounded-[1.4rem] bg-white/10 p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d8e7cc] text-xs font-bold text-[#203f2d]">
                        {step}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[.12em] text-[#c7d9bc]">
                        {tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-medium">{title}</h3>
                    <p className="mt-2 text-xs leading-5 text-white/80 sm:text-sm sm:leading-6">{detail}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-6 text-xs leading-6 text-[#d5e2cc] sm:text-sm">
            At the same time, extension alerts, weather warnings, movement alerts, and insurance records stay connected to the same farm account.
          </p>
        </div>
      </section>

      {/* WHO L-PRES IS BUILT FOR */}
      <section id="who-it-is-for" className="scroll-mt-24 bg-[#f1f2f0] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="max-w-2xl">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#5c795d]">
                Who can use L-PRES
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.08] tracking-[-.03em] sm:text-5xl">
                Built for everyone working with livestock.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#657064] sm:text-base">
                Whether you care for ten birds, a cattle herd, or support hundreds of farmers, L-PRES gives you a clear place to work.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audienceGroups.map(({ title, detail, icon: Icon }, index) => (
              <ScrollReveal key={title} delay={index * 60}>
                <article className="flex h-full flex-col justify-between rounded-[1.4rem] bg-white p-5 sm:p-6">
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf2e8] text-[#244a35]">
                      <Icon size={18} />
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-medium text-[#20291f]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#657064]">{detail}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal className="text-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#5c795d]">
                Simple answers
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-[-.03em] sm:text-4xl">
                Frequently asked questions
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-8 space-y-3">
            {faqs.map(({ question, answer }, index) => (
              <ScrollReveal key={question} delay={index * 50}>
                <details className="faq-item group rounded-[1.1rem] bg-[#f1f2ec] px-5 py-4 open:bg-[#e8eddf]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#2a362b] marker:hidden [&::-webkit-details-marker]:hidden sm:text-base">
                    {question}
                    <span
                      aria-hidden="true"
                      className="faq-plus flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#244a35] group-open:rotate-45"
                    >
                      <span className="text-lg font-normal leading-none">+</span>
                    </span>
                  </summary>
                  <p className="pt-3 pr-8 text-sm leading-6 text-[#5f6a5e]">{answer}</p>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT BAR */}
      <section id="contact" className="scroll-mt-24 px-5 pb-10 sm:px-8 sm:pb-14">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-[1.5rem] bg-[#e9ede5] px-6 py-7 sm:flex-row sm:items-center sm:px-8 sm:py-9">
          <div className="max-w-lg">
            <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#5c795d]">
              Talk with L-PRES
            </p>
            <h2 className="mt-2 font-serif text-2xl leading-tight tracking-[-.025em] sm:text-3xl">
              Have a question about using L-PRES on your farm?
            </h2>
          </div>
          <div className="flex flex-col gap-2.5 sm:min-w-[270px]">
            <a
              href="mailto:info@lpres.ng"
              className="group flex items-center gap-3 rounded-xl bg-white/80 px-4 py-3 transition-colors hover:bg-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#edf1e8] text-[#244a35]">
                <Mail size={15} />
              </span>
              <span>
                <span className="block text-[9px] font-bold uppercase tracking-[.12em] text-[#788174]">
                  Email
                </span>
                <span className="block text-xs font-semibold text-[#2d3d2f]">info@lpres.ng</span>
              </span>
            </a>
            <a
              href="tel:+2348133153568"
              className="group flex items-center gap-3 rounded-xl bg-white/80 px-4 py-3 transition-colors hover:bg-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#edf1e8] text-[#244a35]">
                <Phone size={15} />
              </span>
              <span>
                <span className="block text-[9px] font-bold uppercase tracking-[.12em] text-[#788174]">
                  Call
                </span>
                <span className="block text-xs font-semibold text-[#2d3d2f]">0813 315 3568</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="px-5 pb-12 sm:px-8 sm:pb-16">
        <ScrollReveal>
          <div className="closing-banner relative mx-auto max-w-7xl overflow-hidden rounded-[1.8rem] bg-[#244b35] px-6 py-10 text-center text-white sm:rounded-[2rem] sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="closing-shape closing-shape-left absolute -left-10 top-1/2 h-32 w-32 -translate-y-1/2 rotate-12 rounded-[1.3rem] bg-[#96b47f]/40 sm:-left-5 sm:h-44 sm:w-44"
            />
            <div
              aria-hidden="true"
              className="closing-shape closing-shape-right absolute -right-12 bottom-[-3.5rem] h-36 w-36 -rotate-12 rounded-[1.3rem] bg-[#d8e6ca]/75 sm:-right-2 sm:h-48 sm:w-48"
            />
            <div className="relative mx-auto max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#d1dfc6]">
                How to get started
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.06] tracking-[-.03em] sm:text-5xl">
                Start organizing your livestock farm today.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/80">
                Create your free L-PRES account, add your farm and animal details, and build better records one step at a time.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/register"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#f5f6f0] px-7 py-3 text-sm font-bold text-[#244a35] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  Create your farm account <ArrowRight size={15} />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Sign in to existing account
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <ScrollReveal>
        <PublicFooter includeHeroPhotoCredit />
      </ScrollReveal>
    </main>
  );
}
