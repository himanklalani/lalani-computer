import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Truck, Building, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { RepairServiceBooking } from "@/components/conversion/RepairServiceBooking";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/repair/macbook-repair-mumbai",
  title: "MacBook Repair Mumbai | Air & Pro Diagnostics",
  description:
    "Out-of-warranty MacBook Air & Pro repair in Mumbai MMR: liquid corrosion, battery swaps, display flex/backlight, MagSafe/USB-C ports & logic board triage.",
});

const macModels = [
  "MacBook Air (Intel & Apple Silicon M1/M2/M3/M4)",
  "MacBook Pro 13, 14 & 16 inch (Intel & M-series)",
  "Corporate macOS Mixed Fleet Units",
  "Out-of-Warranty Office Mac Systems",
];

const macFaults = [
  {
    issue: "Liquid Spill & Logic Board Decontamination",
    symptom: "Immediate shutdown, sticky keys, or corrosion after water/coffee exposure.",
    fix: "Disconnect power early; ultrasonic de-corrosion, passive component renewal, and power-rail testing.",
    turnaround: "24 to 72 Hours",
  },
  {
    issue: "USB-C / MagSafe Charging & Dead Board",
    symptom: "Zero chime, charger stays cold, or Thunderbolt ports stop delivering power.",
    fix: "CD3215/CD3217/PD controller inspection, primary power rail isolation, and connector replacement.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "Battery Health Degraded / Service Recommended",
    symptom: "Swollen trackpad, fast percentage drop, or macOS battery service warning.",
    fix: "Safe removal of adhesive-mounted cells and replacement pack with calibration check.",
    turnaround: "24 Hours",
  },
  {
    issue: "Display Backlight, Lines or Flex Fault",
    symptom: "Dim screen visible only under flashlight, vertical bands, or display drops past 90 degrees.",
    fix: "Display assembly replacement or flex/backlight driver circuit diagnosis depending on model.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "Storage Upgrade Eligibility (Intel vs. M-Series)",
    symptom: "Storage full warnings on older office MacBooks.",
    fix: "Clear guidance: soldered SSDs on M-series and newer Intel models cannot be upgraded internally; select older Intel models support SSD replacement.",
    turnaround: "Diagnosis Same Day",
  },
];

const faqs = [
  {
    question: "Are you an Apple Authorized Service Provider?",
    answer:
      "No. Lalani Computers is an independent Fort, Mumbai IT hardware supplier and repair team handling out-of-warranty MacBook diagnostics with a 30-day service warranty. If your MacBook carries active AppleCare coverage, visit an Apple Authorized Service Provider first.",
  },
  {
    question: "Can RAM or SSD be upgraded on Apple Silicon M-series MacBooks?",
    answer:
      "No. Unified memory and SSD storage are soldered on Apple Silicon (M1/M2/M3/M4) and most post-2016 Intel MacBooks. Only older Intel models with removable storage allow internal SSD swaps; for newer models we recommend external Thunderbolt NVMe drives or a higher-tier replacement.",
  },
  {
    question: "Do you handle MacBook repairs outside Mumbai?",
    answer:
      "No. Repair pickups and office visits run strictly within Mumbai MMR. New corporate Apple MacBook supply ships pan-India with GST invoicing.",
  },
  {
    question: "What warranty covers MacBook repair work?",
    answer:
      "Every completed repair includes our 30-day service warranty covering the repaired subsystem or replacement component installed.",
  },
];

export default function MacBookRepairMumbaiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "MacBook Air & Pro Repair in Mumbai",
        serviceType: "Out-of-Warranty MacBook Logic Board, Battery, Display & Liquid Damage Repair",
        provider: { "@id": "https://www.lalanicomputers.com/#localbusiness" },
        areaServed: ["Mumbai", "Navi Mumbai", "Thane"],
        url: "https://www.lalanicomputers.com/repair/macbook-repair-mumbai",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Repair Services", item: "https://www.lalanicomputers.com/repair" },
          { "@type": "ListItem", position: 3, name: "MacBook Repair Mumbai", item: "https://www.lalanicomputers.com/repair/macbook-repair-mumbai" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-warm-bg1 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3.5 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/repair" className="hover:text-primary transition-colors">IT Repair</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-primary font-semibold">MacBook Repair Mumbai</span>
        </div>
      </div>

      <Section variant="dark" className="pt-16 pb-20 bg-primary-dark">
        <div className="max-w-5xl mx-auto text-center px-4">
          <FadeIn>
            <Typography variant="h1" className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              MacBook Air &amp; Pro Repair in Mumbai
            </Typography>
            <Typography variant="lead" className="text-beige/80 max-w-3xl mx-auto mb-10">
              Independent out-of-warranty diagnostics for Intel and Apple Silicon MacBook Air and Pro laptops across Mumbai MMR. Scheduled doorstep pickup and corporate office support dispatched from Fort, Mumbai.
            </Typography>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-left mb-10">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <Truck className="w-5 h-5 text-emerald-400 mb-1" />
                <div className="text-white font-bold text-sm">Doorstep Pickup</div>
                <div className="text-beige/70 text-xs">Mumbai, Navi Mumbai &amp; Thane</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <Building className="w-5 h-5 text-primary-light mb-1" />
                <div className="text-white font-bold text-sm">Corporate Mac Fleets</div>
                <div className="text-beige/70 text-xs">Batch pickup &amp; triage</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-1" />
                <div className="text-white font-bold text-sm">30-Day Warranty</div>
                <div className="text-beige/70 text-xs">Service work guaranteed</div>
              </div>
            </div>
            <a href="#service-booking">
              <Button size="lg" className="bg-primary text-white hover:bg-primary-light">
                Book MacBook Pickup
              </Button>
            </a>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Lalani Computers repairs out-of-warranty MacBook Air and Pro systems across Mumbai MMR, covering liquid damage decontamination, USB-C/MagSafe power faults, batteries, display backlight issues, and logic board diagnostics with a 30-day service warranty. If your Mac still has active AppleCare, claim official Apple support first.
          </p>
        </div>
      </section>

      <Section variant="light" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl sm:text-3xl font-extrabold text-center mb-8">
              Common MacBook Faults We Handle
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[680px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Fault / Service</th>
                    <th className="py-4 px-5 font-semibold">Typical Symptoms</th>
                    <th className="py-4 px-5 font-semibold">Resolution</th>
                    <th className="py-4 px-5 font-semibold whitespace-nowrap">Est. Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {macFaults.map((row) => (
                    <tr key={row.issue} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary">{row.issue}</td>
                      <td className="py-4 px-5 text-xs">{row.symptom}</td>
                      <td className="py-4 px-5 text-xs">{row.fix}</td>
                      <td className="py-4 px-5 text-xs font-mono font-bold whitespace-nowrap">{row.turnaround}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 border border-primary/10">
            <Typography variant="h3" className="text-lg mb-4">Supported MacBook Lineup</Typography>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-dark/85">
              {macModels.map((model) => (
                <div key={model} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                  <span>{model}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <section id="service-booking" className="scroll-mt-24 py-16 bg-warm-bg1/40 border-t border-primary/10">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Typography variant="h2" className="text-2xl sm:text-3xl font-extrabold mb-3">
              Schedule MacBook Doorstep Pickup
            </Typography>
            <Typography variant="body" className="text-text-dark/70 text-sm">
              Share the A-number (e.g., A2337, A2442) from the bottom case for faster triage.
            </Typography>
          </div>
          <RepairServiceBooking />
        </div>
      </section>

      <Section variant="white" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mb-8">MacBook Repair FAQs</Typography>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <Section variant="light" className="py-12 border-t border-primary/10">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
          <Link href="/repair" className="text-primary hover:underline">All IT Hardware Repairs</Link>
          <Link href="/repair/laptop-desktop-repairs" className="text-primary hover:underline">Laptop &amp; Desktop Repairs</Link>
          <Link href="/repair/motherboard-component-repair" className="text-primary hover:underline">Motherboard &amp; BIOS Repair</Link>
          <Link href="/repair/dell-laptop-repair-mumbai" className="text-primary hover:underline">Dell Repair Mumbai</Link>
          <Link href="/repair/hp-laptop-repair-mumbai" className="text-primary hover:underline">HP Repair Mumbai</Link>
          <Link href="/repair/lenovo-thinkpad-repair-mumbai" className="text-primary hover:underline">Lenovo ThinkPad Repair</Link>
          <Link href="/products/computing" className="text-primary hover:underline">New Corporate MacBooks</Link>
        </div>
      </Section>
    </>
  );
}

