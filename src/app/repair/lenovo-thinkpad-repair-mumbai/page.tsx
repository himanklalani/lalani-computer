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
  path: "/repair/lenovo-thinkpad-repair-mumbai",
  title: "Lenovo ThinkPad Repair Mumbai | Port, Hinge & SSD",
  description:
    "Out-of-warranty Lenovo ThinkPad, IdeaPad & Yoga repair in Mumbai MMR: USB-C/Thunderbolt ports, TrackPoint keyboards, hinges, batteries & SSD upgrades.",
});

const lenovoModels = [
  "Lenovo ThinkPad T, L, E, P & X1 Carbon Series",
  "Lenovo ThinkBook Office Notebooks",
  "Lenovo IdeaPad Slim & Flex Series",
  "Lenovo Yoga & Legion Laptops",
];

const lenovoFaults = [
  {
    issue: "Loose USB-C Charging or Thunderbolt Port",
    symptom: "Laptop stops charging, fails to detect USB-C dock monitors, or charges only on one side.",
    fix: "Board-level Type-C port replacement and power delivery/Thunderbolt controller inspection.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "Backlit / TrackPoint Keyboard & Spill Damage",
    symptom: "Keys repeating, unresponsive rows, or sticky TrackPoint buttons after coffee/water spills.",
    fix: "OEM-spec keyboard module replacement and internal spill decontamination check.",
    turnaround: "24 Hours",
  },
  {
    issue: "IdeaPad / Yoga Hinge & Bezel Separation",
    symptom: "Screen frame lifts at the lower corner when opening or lid clicks loudly.",
    fix: "Reinforced brass screw mount repair and hinge tension recalibration without full shell replacement.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "Battery Drain, Dual-Battery & No Power",
    symptom: "Rapid drop from 40% to 0%, swollen internal cell, or dead motherboard with zero LEDs.",
    fix: "Battery replacement, 20V power rail short-circuit diagnosis, and faulty IC replacement.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "NVMe SSD / RAM Expansion & Clean OS Reload",
    symptom: "Heavy Docker, IDE, or Excel lag, outdated SATA SSDs, or corrupted Windows updates.",
    fix: "Upgrade open RAM/NVMe slots, back up user data, and install clean Windows or Linux builds.",
    turnaround: "Same Day",
  },
];

const faqs = [
  {
    question: "Are you an official Lenovo authorized service center?",
    answer:
      "No. Lalani Computers is an independent Fort, Mumbai IT hardware supplier and repair team servicing out-of-warranty Lenovo laptops with a 30-day service warranty. If your laptop carries active Lenovo Premier Support, log your ticket with Lenovo first.",
  },
  {
    question: "Do you unlock forgotten BIOS supervisor passwords on corporate laptops?",
    answer:
      "We only service firmware or BIOS restoration faults (such as corrupted updates causing no display) and require clear ownership authorization before any board-level work.",
  },
  {
    question: "Do you service Lenovo repairs outside Mumbai?",
    answer:
      "No. Hardware repairs operate strictly via doorstep pickup or on-site visits across Mumbai MMR. New Lenovo ThinkPad and ThinkBook supply ships pan-India with GST invoicing.",
  },
  {
    question: "What warranty covers Lenovo laptop repairs?",
    answer:
      "Every completed repair includes a 30-day service warranty covering the work performed. New OEM replacement parts such as SSDs or RAM modules retain their applicable manufacturer warranties.",
  },
];

export default function LenovoThinkPadRepairMumbaiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Lenovo ThinkPad & IdeaPad Repair in Mumbai",
        serviceType: "Out-of-Warranty Lenovo ThinkPad, ThinkBook, IdeaPad & Yoga Hardware Repair",
        provider: { "@id": "https://www.lalanicomputers.com/#localbusiness" },
        areaServed: ["Mumbai", "Navi Mumbai", "Thane"],
        url: "https://www.lalanicomputers.com/repair/lenovo-thinkpad-repair-mumbai",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Repair Services", item: "https://www.lalanicomputers.com/repair" },
          { "@type": "ListItem", position: 3, name: "Lenovo ThinkPad Repair Mumbai", item: "https://www.lalanicomputers.com/repair/lenovo-thinkpad-repair-mumbai" },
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
          <span className="text-primary font-semibold">Lenovo ThinkPad Repair Mumbai</span>
        </div>
      </div>

      <Section variant="dark" className="pt-16 pb-20 bg-primary-dark">
        <div className="max-w-5xl mx-auto text-center px-4">
          <FadeIn>
            <Typography variant="h1" className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Lenovo ThinkPad &amp; IdeaPad Repair in Mumbai
            </Typography>
            <Typography variant="lead" className="text-beige/80 max-w-3xl mx-auto mb-10">
              Independent out-of-warranty repair for ThinkPad T/L/E/P/X1, ThinkBook, IdeaPad, and Yoga laptops across Mumbai MMR. Doorstep pickup and on-site corporate fleet servicing dispatched from Fort, Mumbai.
            </Typography>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-left mb-10">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <Truck className="w-5 h-5 text-emerald-400 mb-1" />
                <div className="text-white font-bold text-sm">Doorstep Pickup</div>
                <div className="text-beige/70 text-xs">Mumbai, Navi Mumbai &amp; Thane</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <Building className="w-5 h-5 text-primary-light mb-1" />
                <div className="text-white font-bold text-sm">Fleet On-Site Visits</div>
                <div className="text-beige/70 text-xs">5+ office Lenovo laptops</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-1" />
                <div className="text-white font-bold text-sm">30-Day Warranty</div>
                <div className="text-beige/70 text-xs">Service work guaranteed</div>
              </div>
            </div>
            <a href="#service-booking">
              <Button size="lg" className="bg-primary text-white hover:bg-primary-light">
                Book Lenovo Repair Pickup
              </Button>
            </a>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Lalani Computers repairs out-of-warranty Lenovo ThinkPad, ThinkBook, IdeaPad, and Yoga laptops across Mumbai MMR. Common jobs include USB-C charging port rework, TrackPoint keyboard swaps, hinge fabrication, battery replacements, motherboard diagnostics, and NVMe SSD/RAM upgrades backed by a 30-day service warranty.
          </p>
        </div>
      </section>

      <Section variant="light" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl sm:text-3xl font-extrabold text-center mb-8">
              Common Lenovo Faults We Fix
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
                  {lenovoFaults.map((row) => (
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
            <Typography variant="h3" className="text-lg mb-4">Supported Lenovo Laptop Series</Typography>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-dark/85">
              {lenovoModels.map((model) => (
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
              Schedule Lenovo Doorstep Pickup or On-Site Visit
            </Typography>
            <Typography variant="body" className="text-text-dark/70 text-sm">
              Share your ThinkPad or IdeaPad machine type (MTM) for faster parts matching.
            </Typography>
          </div>
          <RepairServiceBooking />
        </div>
      </section>

      <Section variant="white" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mb-8">Lenovo Repair FAQs</Typography>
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
          <Link href="/repair/macbook-repair-mumbai" className="text-primary hover:underline">MacBook Repair Mumbai</Link>
          <Link href="/products/computing" className="text-primary hover:underline">New Lenovo Corporate Laptops</Link>
        </div>
      </Section>
    </>
  );
}

