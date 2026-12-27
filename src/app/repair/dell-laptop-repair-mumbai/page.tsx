import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Truck, Building, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { RepairServiceBooking } from "@/components/conversion/RepairServiceBooking";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/repair/dell-laptop-repair-mumbai",
  title: "Dell Laptop Repair Mumbai | Latitude, Precision & XPS",
  description:
    "Out-of-warranty Dell repair in Mumbai for Latitude, Precision, Inspiron, Vostro & XPS: screens, batteries, hinges, DC jacks, SSD & BIOS fixes.",
});

const dellModels = [
  "Dell Latitude (3000, 5000 & 7000 Series)",
  "Dell Precision Mobile Workstations",
  "Dell Inspiron & Vostro Office Notebooks",
  "Dell XPS Ultrabooks",
];

const dellFaults = [
  {
    issue: "Broken Hinges & Back Cover Separation",
    symptom: "Cracking sound when opening the lid or bezel popping loose near Inspiron / Vostro corners.",
    fix: "Internal brass mount rebuilding, hinge tension tuning, and panel realignment without full chassis replacement.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "Cracked Display or Flickering LCD",
    symptom: "Vertical lines, cracked glass, dim backlight, or blank screen on Latitude / XPS laptops.",
    fix: "Original-spec FHD/IPS display replacement matching connector pinout and brightness rating.",
    turnaround: "Same Day / 24 Hours",
  },
  {
    issue: "Swollen Battery or 'AC Adapter Not Recognized'",
    symptom: "Trackpad bulging, fast drain, or BIOS warning stating charger wattage cannot be detected.",
    fix: "Safe swollen battery removal, OEM-spec cell replacement, DC jack / USB-C PD controller inspection.",
    turnaround: "24 Hours",
  },
  {
    issue: "No Power, Short Circuit or BIOS Corruption",
    symptom: "Zero LED response, charger light turning off on plug-in, or fans spinning with no display.",
    fix: "19V rail short-circuit diagnosis, MOSFET/IC replacement, and clean BIOS region reprogramming.",
    turnaround: "24 to 48 Hours",
  },
  {
    issue: "Slow Boot, NVMe SSD / RAM Upgrade & OS Format",
    symptom: "High disk usage on older HDDs, Windows blue screens, or heavy Excel/CAD slowdowns.",
    fix: "NVMe SSD migration, DDR4/DDR5 RAM upgrade, data backup, and clean Windows Pro installation.",
    turnaround: "Same Day",
  },
];

const faqs = [
  {
    question: "Are you an official Dell authorized service center?",
    answer:
      "No. Lalani Computers is an independent Fort, Mumbai IT hardware supplier and repair specialist servicing out-of-warranty Dell laptops with genuine OEM-spec components and a 30-day service warranty. If your laptop still holds an active Dell ProSupport warranty, we recommend logging the ticket directly with Dell first.",
  },
  {
    question: "Do you repair Dell Latitude and Precision fleets on-site in Mumbai offices?",
    answer:
      "Yes. For corporate offices needing SSD/RAM upgrades, battery swaps, or diagnostics on multiple Dell systems, our engineers visit offices in South Mumbai, BKC, Lower Parel, Andheri, Powai, Navi Mumbai, and Thane.",
  },
  {
    question: "How is my Dell laptop collected for repair?",
    answer:
      "You do not need to visit a shop. Schedule a doorstep pickup from your residence or office in Mumbai MMR using the booking form on this page or WhatsApp, and receive an itemized acknowledgment receipt.",
  },
  {
    question: "What warranty covers Dell laptop repairs?",
    answer:
      "Every completed repair includes our 30-day service warranty on the work performed. New OEM replacement parts such as SSDs or RAM modules also retain their applicable manufacturer warranties.",
  },
];

export default function DellLaptopRepairMumbaiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Dell Laptop Repair in Mumbai",
        serviceType: "Out-of-Warranty Dell Latitude, Precision, Inspiron, Vostro & XPS Hardware Repair",
        provider: { "@id": "https://www.lalanicomputers.com/#localbusiness" },
        areaServed: ["Mumbai", "Navi Mumbai", "Thane"],
        url: "https://www.lalanicomputers.com/repair/dell-laptop-repair-mumbai",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Repair Services", item: "https://www.lalanicomputers.com/repair" },
          { "@type": "ListItem", position: 3, name: "Dell Laptop Repair Mumbai", item: "https://www.lalanicomputers.com/repair/dell-laptop-repair-mumbai" },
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
          <span className="text-primary font-semibold">Dell Laptop Repair Mumbai</span>
        </div>
      </div>

      <Section variant="dark" className="pt-16 pb-20 bg-primary-dark">
        <div className="max-w-5xl mx-auto text-center px-4">
          <FadeIn>
            <Typography variant="h1" className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Dell Laptop Repair in Mumbai
            </Typography>
            <Typography variant="lead" className="text-beige/80 max-w-3xl mx-auto mb-10">
              Independent, out-of-warranty hardware servicing for Dell Latitude, Precision, Inspiron, Vostro, and XPS laptops. Scheduled doorstep pickup across Mumbai MMR and on-site corporate fleet support dispatched from Fort, Mumbai.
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
                <div className="text-beige/70 text-xs">5+ office Dell laptops</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-1" />
                <div className="text-white font-bold text-sm">30-Day Warranty</div>
                <div className="text-beige/70 text-xs">Service work guaranteed</div>
              </div>
            </div>
            <a href="#service-booking" className={buttonClasses({ size: "lg", className: "bg-primary text-white hover:bg-primary-light" })}>
                Book Dell Repair Pickup
              </a>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Lalani Computers repairs out-of-warranty Dell Latitude, Precision, Inspiron, Vostro, and XPS laptops in Mumbai using genuine OEM-spec displays, batteries, hinges, DC jacks, and SSD/RAM upgrades. Every repair carries a 30-day service warranty. If your system still carries an active Dell ProSupport plan, claim that with Dell first.
          </p>
        </div>
      </section>

      <Section variant="light" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl sm:text-3xl font-extrabold text-center mb-8">
              Common Dell Faults We Fix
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
                  {dellFaults.map((row) => (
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
            <Typography variant="h3" className="text-lg mb-4">Supported Dell Laptop Series</Typography>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-dark/85">
              {dellModels.map((model) => (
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
              Schedule Dell Doorstep Pickup or On-Site Visit
            </Typography>
            <Typography variant="body" className="text-text-dark/70 text-sm">
              Include your Dell model number or service tag if handy for faster parts matching.
            </Typography>
          </div>
          <RepairServiceBooking />
        </div>
      </section>

      <Section variant="white" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mb-8">Dell Repair FAQs</Typography>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <Section variant="light" className="py-12 border-t border-primary/10">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
          <Link href="/repair" className="text-primary hover:underline">All IT Hardware Repairs</Link>
          <Link href="/repair/laptop-desktop-repairs" className="text-primary hover:underline">Laptop &amp; Desktop Repairs</Link>
          <Link href="/repair/hp-laptop-repair-mumbai" className="text-primary hover:underline">HP Repair Mumbai</Link>
          <Link href="/repair/lenovo-thinkpad-repair-mumbai" className="text-primary hover:underline">Lenovo ThinkPad Repair</Link>
          <Link href="/repair/macbook-repair-mumbai" className="text-primary hover:underline">MacBook Repair Mumbai</Link>
          <Link href="/repair/motherboard-component-repair" className="text-primary hover:underline">Motherboard &amp; BIOS Repair</Link>
          <Link href="/repair/repair-warranty-and-sla-policy" className="text-primary hover:underline">Repair Policy &amp; Warranty</Link>
          <Link href="/products/computing" className="text-primary hover:underline">New Dell Corporate Laptops</Link>
        </div>
      </Section>
    </>
  );
}

