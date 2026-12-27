import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Cable } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/office-network-setup-india/cat6-vs-cat6a-vs-fiber",
  title: "Cat6 vs Cat6A vs Fiber for Offices (2027 Guide)",
  description:
    "Compare Cat6, Cat6A and fiber optic cabling for Indian offices: speed, PoE+ heat, conduit size, solid copper vs fake CCA checks & floor uplinks.",
  type: "article",
});

const cablingRows = [
  {
    feature: "Practical Speed & Distance",
    cat6: "1 Gbps to 100m (10 Gbps up to 37 to 55m)",
    cat6a: "10 Gbps full 100m channel",
    fiber: "10G / 40G / 100G beyond 100m (single-mode km scale)",
  },
  {
    feature: "PoE+ / Wi-Fi 6 & CCTV",
    cat6: "Works cleanly for standard APs, phones & IP cameras",
    cat6a: "Better heat dissipation in dense PoE+ bundles",
    fiber: "Data only (no PoE power; pair with local switch)",
  },
  {
    feature: "Cable Thickness & Conduit Space",
    cat6: "Slim, easiest to pull in existing tight conduits",
    cat6a: "Thicker jacket, larger bend radius & conduit fill",
    fiber: "Very slim, requires fusion splicing & bend care",
  },
  {
    feature: "Where It Fits Best",
    cat6: "Most 10 to 150 seat desk drops & Wi-Fi 6 AP runs",
    cat6a: "Heavy media/NAS bays, Wi-Fi 6E/7 future proofing",
    fiber: "Inter-floor risers, server rooms & warehouse spans",
  },
];

const faqs = [
  {
    question: "Is Cat6 enough for a 30 to 100 seat Indian office in 2027?",
    answer:
      "Yes, provided you install 100% solid bare-copper Cat6 (never copper-clad aluminum) and test every run after termination. Most desks, IP cameras, and Wi-Fi 6 access points run well on genuine Cat6, paired with fiber uplinks between floors.",
  },
  {
    question: "How do buyers spot cheap Copper-Clad Aluminum (CCA) cable before installation?",
    answer:
      "Check the outer jacket print and reel datasheet for pure solid bare copper (23 AWG) ratings and verify weight per 305m box. CCA runs brittle, overheats under PoE+, causes intermittent packet drops, and fails standard Fluke certification.",
  },
  {
    question: "When should an office spend extra for Cat6A?",
    answer:
      "Choose Cat6A when pulling permanent runs into inaccessible false ceilings for 10GbE studio/NAS workstations, high-density PoE+ racks, or offices expecting 7 to 10 years before re-cabling.",
  },
];

export default function Cat6VsCat6aVsFiberPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Cat6 vs Cat6A vs Fiber for Indian Offices (2027 Guide)",
        description:
          "Comparison of Cat6, Cat6A, and fiber optic cabling covering speed, distance, PoE+ bundles, conduit fill, solid copper checks, and multi-floor risers.",
        datePublished: "2026-12-27",
        dateModified: "2026-12-27",
        author: { "@id": "https://www.lalanicomputers.com/#organization" },
        publisher: { "@id": "https://www.lalanicomputers.com/#organization" },
        mainEntityOfPage: "https://www.lalanicomputers.com/solutions/office-network-setup-india/cat6-vs-cat6a-vs-fiber",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Office Network Setup", item: "https://www.lalanicomputers.com/solutions/office-network-setup-india" },
          { "@type": "ListItem", position: 3, name: "Cat6 vs Cat6A vs Fiber", item: "https://www.lalanicomputers.com/solutions/office-network-setup-india/cat6-vs-cat6a-vs-fiber" },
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
          <Link href="/solutions/office-network-setup-india" className="hover:text-primary transition-colors">Office Network Setup</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-primary">Cat6 vs Cat6A vs Fiber</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Cat6 vs Cat6A vs Fiber for Indian Offices</Typography>
            <Typography variant="lead" className="mb-5">
              Choose the right horizontal cabling and floor-to-floor uplinks before false ceilings close, without overspending or falling for counterfeit CCA reels.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" scopeNote="Pan-India project supply" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Use 100% solid-copper Cat6 for standard desk drops, IP cameras, and Wi-Fi 6 access points. Step up to Cat6A for permanent 10GbE studio links or heavy PoE+ bundles in sealed ceilings. Use fiber optic risers whenever connecting racks across separate floors, server rooms, or runs past 90 meters.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl text-center mb-6">
              Side-by-Side Cabling Comparison
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[720px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Factor</th>
                    <th className="py-4 px-5 font-semibold">Cat6 (Solid Copper)</th>
                    <th className="py-4 px-5 font-semibold">Cat6A (10G Channel)</th>
                    <th className="py-4 px-5 font-semibold">Fiber Optic (OM3/OM4/SM)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {cablingRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary">{row.feature}</td>
                      <td className="py-4 px-5">{row.cat6}</td>
                      <td className="py-4 px-5">{row.cat6a}</td>
                      <td className="py-4 px-5">{row.fiber}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10">
            <div className="flex items-center gap-3 mb-4">
              <Cable className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-xl">Practical Site Acceptance Checks</Typography>
            </div>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {[
                "Add a 15% spare drop buffer across desks and meeting rooms so expansion never requires opening ceilings.",
                "Verify sealed manufacturer reels for 23 AWG solid bare copper markings before contractors begin pulling.",
                "Route data conduits separately from high-voltage power lines to cut electromagnetic interference.",
                "Request matched printed labels at both wall faceplates and rack patch panels plus Fluke test sign-off.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section variant="light" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mb-8">Frequently Asked Questions</Typography>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <Section variant="white" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto text-center bg-warm-bg1/60 p-8 rounded-3xl border border-primary/10">
          <Typography variant="h2" className="text-2xl mb-3">Estimate Your Cable Boxes, Switches &amp; Racks</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Enter seat count, floors, and cabling grade in our free BOM estimator to get hardware quantities with zero guessed rupee pricing.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/solutions/office-network-setup-india#bom-estimator" className={buttonClasses({ variant: "primary" })}>
              Open Network BOM Estimator
            </Link>
            <Link href="/contact" className={buttonClasses({ variant: "secondary", className: "bg-white" })}>
              Request Cabling Quote
            </Link>
          </div>
          <div className="mt-6 pt-5 border-t border-primary/10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold">
            <Link href="/solutions/office-network-setup-india" className="text-primary hover:underline">Office Network Setup India</Link>
            <Link href="/solutions/office-network-setup-india/networking-guide" className="text-primary hover:underline">Office Networking Guide</Link>
            <Link href="/solutions/office-setup/mumbai-office-it-readiness-guide" className="text-primary hover:underline">Mumbai Tower IT Readiness</Link>
            <Link href="/solutions/networking-wifi" className="text-primary hover:underline">Enterprise Wi-Fi 6</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

