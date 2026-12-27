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
  path: "/repair/hp-laptop-repair-mumbai",
  title: "HP Laptop Repair Mumbai | EliteBook, ProBook & Pavilion",
  description:
    "Out-of-warranty HP laptop repair in Mumbai MMR for EliteBook, ProBook, ZBook, Pavilion & Envy: hinges, batteries, USB-C PD, SSD upgrades & BIOS recovery.",
});

const hpModels = [
  "HP EliteBook (800 & 1000 Commercial Series)",
  "HP ProBook (400 & 600 Office Series)",
  "HP ZBook Mobile Workstations",
  "HP Pavilion, Envy & Spectre Notebooks",
];

const hpFaults = [
  {
    issue: "Pavilion / Envy Hinge Separation & Lid Crack",
    symptom: "Bottom corner pops open when lifting the lid or hinge pulls brass inserts out of the palmrest.",
    fix: "Internal brass mount fabrication, hinge tension balancing, and lid bracket alignment without full body swaps.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "Swollen Battery or Fast Charge Drop",
    symptom: "Trackpad raised, sudden shutdown off adapter, or HP BIOS battery alert at startup.",
    fix: "Safe cell extraction and OEM-spec lithium battery pack replacement with charge-cycle testing.",
    turnaround: "24 Hours",
  },
  {
    issue: "USB-C PD / Barrel DC Jack Not Charging",
    symptom: "Adapter LED stays dark, charging works only at an angle, or port feels loose.",
    fix: "Direct DC jack replacement or board-level USB-C power controller diagnosis and rework.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "BIOS Recovery Failure / No Display (Caps Blink)",
    symptom: "Power LED lights up with blinking Caps Lock codes or black screen after interrupted Windows BIOS update.",
    fix: "Dedicated BIOS chip backup, clean firmware region reprogramming, and verified POST display testing.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "Fan Whine, Thermal Throttling & SSD Upgrade",
    symptom: "Loud rattling fan, overheating shutdowns under video calls, or slow HDD boot times.",
    fix: "Cooling fan replacement, thermal paste overhaul, NVMe SSD/RAM upgrade, and clean OS installation.",
    turnaround: "Same Day",
  },
];

const faqs = [
  {
    question: "Are you an official HP authorized service center?",
    answer:
      "No. Lalani Computers is an independent Fort, Mumbai IT hardware supplier and repair team handling out-of-warranty HP laptops with genuine OEM-spec parts and a 30-day service warranty. If your device carries an active HP Care Pack warranty, log the claim with HP first.",
  },
  {
    question: "Is HP laptop repair available outside Mumbai?",
    answer:
      "Hardware repair pickups and on-site engineer visits operate strictly within Mumbai MMR (South Mumbai, BKC, Lower Parel, Andheri, Powai, Navi Mumbai, and Thane). New HP corporate laptop supply ships pan-India.",
  },
  {
    question: "Can you service a batch of HP EliteBook or ProBook laptops at our office?",
    answer:
      "Yes. For 5 or more office laptops requiring SSD/RAM upgrades, battery replacements, or thermal servicing, our engineers visit your Mumbai premises directly.",
  },
  {
    question: "What warranty covers completed HP repairs?",
    answer:
      "Every completed repair carries a 30-day service warranty on the work performed. New OEM replacement parts such as SSDs or RAM modules also retain their applicable manufacturer warranties.",
  },
];

export default function HpLaptopRepairMumbaiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "HP Laptop Repair in Mumbai",
        serviceType: "Out-of-Warranty HP EliteBook, ProBook, ZBook, Pavilion & Envy Repair",
        provider: { "@id": "https://www.lalanicomputers.com/#localbusiness" },
        areaServed: ["Mumbai", "Navi Mumbai", "Thane"],
        url: "https://www.lalanicomputers.com/repair/hp-laptop-repair-mumbai",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Repair Services", item: "https://www.lalanicomputers.com/repair" },
          { "@type": "ListItem", position: 3, name: "HP Laptop Repair Mumbai", item: "https://www.lalanicomputers.com/repair/hp-laptop-repair-mumbai" },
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
          <span className="text-primary font-semibold">HP Laptop Repair Mumbai</span>
        </div>
      </div>

      <Section variant="dark" className="pt-16 pb-20 bg-primary-dark">
        <div className="max-w-5xl mx-auto text-center px-4">
          <FadeIn>
            <Typography variant="h1" className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              HP Laptop Repair in Mumbai
            </Typography>
            <Typography variant="lead" className="text-beige/80 max-w-3xl mx-auto mb-10">
              Independent out-of-warranty hardware service for HP EliteBook, ProBook, ZBook, Pavilion, Envy, and Spectre laptops. Scheduled doorstep pickup across Mumbai MMR and on-site corporate fleet visits from Fort, Mumbai.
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
                <div className="text-beige/70 text-xs">5+ office HP laptops</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-1" />
                <div className="text-white font-bold text-sm">30-Day Warranty</div>
                <div className="text-beige/70 text-xs">Service work guaranteed</div>
              </div>
            </div>
            <a href="#service-booking">
              <Button size="lg" className="bg-primary text-white hover:bg-primary-light">
                Book HP Repair Pickup
              </Button>
            </a>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Lalani Computers services out-of-warranty HP EliteBook, ProBook, ZBook, Pavilion, and Envy laptops strictly across Mumbai MMR. We fix hinge separation, swollen batteries, USB-C PD charging faults, BIOS recovery loops, fans, and SSD/RAM upgrades backed by a 30-day service warranty. Check active HP Care Pack coverage first.
          </p>
        </div>
      </section>

      <Section variant="light" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl sm:text-3xl font-extrabold text-center mb-8">
              Common HP Faults We Fix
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
                  {hpFaults.map((row) => (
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
            <Typography variant="h3" className="text-lg mb-4">Supported HP Laptop Series</Typography>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-dark/85">
              {hpModels.map((model) => (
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
              Schedule HP Doorstep Pickup or On-Site Visit
            </Typography>
            <Typography variant="body" className="text-text-dark/70 text-sm">
              Share your HP model or product number for quicker parts matching.
            </Typography>
          </div>
          <RepairServiceBooking />
        </div>
      </section>

      <Section variant="white" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mb-8">HP Repair FAQs</Typography>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <Section variant="light" className="py-12 border-t border-primary/10">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
          <Link href="/repair" className="text-primary hover:underline">All IT Hardware Repairs</Link>
          <Link href="/repair/laptop-desktop-repairs" className="text-primary hover:underline">Laptop &amp; Desktop Repairs</Link>
          <Link href="/repair/motherboard-component-repair" className="text-primary hover:underline">Motherboard &amp; BIOS Repair</Link>
          <Link href="/repair/dell-laptop-repair-mumbai" className="text-primary hover:underline">Dell Repair Mumbai</Link>
          <Link href="/repair/lenovo-thinkpad-repair-mumbai" className="text-primary hover:underline">Lenovo ThinkPad Repair</Link>
          <Link href="/repair/macbook-repair-mumbai" className="text-primary hover:underline">MacBook Repair Mumbai</Link>
          <Link href="/products/computing" className="text-primary hover:underline">New HP Business Laptops</Link>
        </div>
      </Section>
    </>
  );
}

