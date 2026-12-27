import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/repair/repair-warranty-and-sla-policy",
  title: "IT Repair Policy, Warranty & Turnaround Mumbai",
  description:
    "Read Lalani Computers Mumbai MMR repair policy: diagnostic fee approval, 30-day service warranty vs OEM part warranty, data privacy & turnaround times.",
});

const turnaroundRows = [
  {
    service: "SSD / RAM Upgrades & OS Re-imaging",
    location: "Doorstep or office visit (Mumbai MMR)",
    window: "Same day to 24 hours",
    warranty: "30-day labor warranty + OEM drive/RAM warranty",
  },
  {
    service: "Screen, Keyboard, Battery & Hinge Work",
    location: "Doorstep pickup or Fort lab",
    window: "24 to 48 hours (subject to part stock)",
    warranty: "30-day labor warranty + OEM part warranty",
  },
  {
    service: "Motherboard Short Circuit & BIOS Diagnostics",
    location: "Fort, Mumbai diagnostic bench",
    window: "2 to 5 business days after approval",
    warranty: "30-day warranty on the exact repaired circuit",
  },
  {
    service: "Corporate Batch SSD / RAM Upgrades (10 to 50 units)",
    location: "Scheduled after-hours or weekend office visit",
    window: "1 to 2 weekend shifts (planned upfront)",
    warranty: "30-day labor warranty + OEM component warranty",
  },
];

const faqs = [
  {
    question: "How are diagnostic and visit fees handled before repair?",
    answer:
      "Diagnostic and visit fee applicability is confirmed upfront before dispatch based on Mumbai MMR zone and device type; repair work proceeds only after written quote approval.",
  },
  {
    question: "Are standby or loaner laptops provided during repairs?",
    answer:
      "Standby or loaner systems are not guaranteed for one-off repairs; availability for active corporate AMC contracts depends on stock and contract terms.",
  },
  {
    question: "Do you wipe customer storage drives during hardware repairs?",
    answer:
      "No. Hardware repairs such as screens, batteries, hinges, keyboards, and board power diagnostics do not format your drive. OS re-installation or storage swaps happen only after explicit customer confirmation.",
  },
  {
    question: "Do hardware repairs cover cities outside Mumbai?",
    answer:
      "No. Doorstep pickup, bench repairs, and on-site engineering visits are limited to Mumbai MMR (Fort, South Mumbai, BKC, Lower Parel, Andheri, Powai, Thane, and Navi Mumbai). All new hardware supply ships pan-India.",
  },
];

export default function RepairWarrantyPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "IT Repair Policy, Warranty & Turnaround in Mumbai MMR",
        description:
          "Diagnostic fee approval policy, 30-day labor warranty vs OEM part warranty, data handling protocol, loaner terms, and turnaround expectations for Mumbai MMR.",
        datePublished: "2026-12-27",
        dateModified: "2026-12-27",
        publisher: { "@id": "https://www.lalanicomputers.com/#organization" },
        url: "https://www.lalanicomputers.com/repair/repair-warranty-and-sla-policy",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "IT Hardware Repair", item: "https://www.lalanicomputers.com/repair" },
          { "@type": "ListItem", position: 3, name: "Repair Policy & Warranty", item: "https://www.lalanicomputers.com/repair/repair-warranty-and-sla-policy" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-warm-bg1 border-b border-primary/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link href="/repair" className="hover:text-primary transition-colors">IT Hardware Repair</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-primary">Repair Policy &amp; Warranty</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">IT Repair Policy, Warranty &amp; Turnaround</Typography>
            <Typography variant="lead" className="mb-5">
              Clear rules on upfront quote approval, service labor warranty versus OEM part warranty, drive privacy, and typical Mumbai MMR turnaround windows.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" scopeNote="Mumbai MMR repairs only" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Diagnostic and visit fee applicability is confirmed upfront before dispatch based on Mumbai MMR zone and device type; repair work proceeds only after written quote approval. Hardware repairs carry a 30-day service warranty on completed labor alongside applicable OEM component warranties. Repairs serve Mumbai MMR only from our Fort HQ.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10 space-y-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-primary flex-shrink-0" />
                <Typography variant="h2" className="text-xl">Core Service Commitments</Typography>
              </div>
              <ul className="space-y-3 text-sm text-text-dark/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span><strong>No surprise billing:</strong> Diagnostic and visit fee applicability is confirmed upfront before dispatch based on Mumbai MMR zone and device type; repair work proceeds only after written quote approval.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span><strong>Labor vs. part warranty:</strong> 30-day warranty covers the exact completed repair labor; new OEM SSDs, RAM, and replacement modules carry their respective manufacturer warranty terms.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span><strong>Independent service notice:</strong> Always check active OEM warranty first. Lalani Computers operates as an independent out-of-warranty repair desk in Fort, Mumbai.</span>
                </li>
              </ul>
            </div>

            <div className="bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10 space-y-3">
              <Typography variant="h2" className="text-xl">Data Privacy &amp; Loaner Policy</Typography>
              <ul className="space-y-3 text-sm text-text-dark/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span><strong>No unauthorized wiping:</strong> Drives are never formatted during screen, hinge, battery, keyboard, or power-rail service. Always maintain an off-device backup before major upgrades.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span><strong>Loaner / standby terms:</strong> Standby or loaner systems are not guaranteed for one-off repairs; availability for active corporate AMC contracts depends on stock and contract terms.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span><strong>Physical damage &amp; liquid exclusions:</strong> Repeat liquid corrosion, power surges, or new drop damage fall outside the 30-day repair warranty.</span>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl text-center mb-6">
              Typical Mumbai MMR Turnaround Expectations
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[740px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Service Category</th>
                    <th className="py-4 px-5 font-semibold">Service Mode</th>
                    <th className="py-4 px-5 font-semibold">Typical Window</th>
                    <th className="py-4 px-5 font-semibold">Warranty Coverage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {turnaroundRows.map((row) => (
                    <tr key={row.service} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary">{row.service}</td>
                      <td className="py-4 px-5">{row.location}</td>
                      <td className="py-4 px-5 whitespace-nowrap">{row.window}</td>
                      <td className="py-4 px-5 text-xs">{row.warranty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      <Section variant="light" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mb-8">Policy FAQs</Typography>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <Section variant="white" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto text-center bg-warm-bg1/60 p-8 rounded-3xl border border-primary/10">
          <Typography variant="h2" className="text-2xl mb-3">Book Doorstep Pickup or On-Site Diagnosis</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Share device model and issue for an upfront fee confirmation across Mumbai MMR.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/repair#service-booking" className={buttonClasses({ variant: "primary" })}>
              Schedule Repair Assessment
            </Link>
            <Link href="/solutions/amc-support" className={buttonClasses({ variant: "secondary", className: "bg-white" })}>
              Explore Corporate AMC
            </Link>
          </div>
          <div className="mt-6 pt-5 border-t border-primary/10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold">
            <Link href="/repair" className="text-primary hover:underline">All IT Hardware Repairs</Link>
            <Link href="/repair/laptop-desktop-repairs" className="text-primary hover:underline">Laptop &amp; Desktop Repairs</Link>
            <Link href="/repair/motherboard-component-repair" className="text-primary hover:underline">Motherboard &amp; BIOS Repair</Link>
            <Link href="/repair/dell-laptop-repair-mumbai" className="text-primary hover:underline">Dell Repair</Link>
            <Link href="/repair/hp-laptop-repair-mumbai" className="text-primary hover:underline">HP Repair</Link>
            <Link href="/repair/lenovo-thinkpad-repair-mumbai" className="text-primary hover:underline">Lenovo Repair</Link>
            <Link href="/repair/macbook-repair-mumbai" className="text-primary hover:underline">MacBook Repair</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

