import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Laptop } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/products/computing/commercial-vs-consumer-laptops",
  title: "Commercial vs Consumer Laptops for Fleets India",
  description:
    "Compare commercial laptops (Latitude, ThinkPad, EliteBook) against consumer models for office fleets: hinges, warranty, spares, TPM 2.0 & GST supply.",
  type: "article",
});

const compareRows = [
  {
    area: "Chassis & Hinge Durability",
    commercial: "Tested for repeated open/close cycles, stiffer hinge mounts, reinforced lids",
    consumer: "Thinner plastic hinge bosses prone to cracking under daily bag travel",
  },
  {
    area: "Warranty & On-Site Support",
    commercial: "Business 1 to 3 year next-business-day on-site tiers (ProSupport, Premier, Care Pack)",
    consumer: "Typically 1 year carry-in depot service with longer downtime",
  },
  {
    area: "Upgrade & Spare Continuity",
    commercial: "Consistent parts, batteries & keyboards kept stocked across model cycles",
    consumer: "Frequent yearly board/shell changes make parts harder after 2 years",
  },
  {
    area: "Security & Fleet Readiness",
    commercial: "Hardware TPM 2.0, BIOS lock controls, Windows Pro imaging readiness",
    consumer: "Windows Home edition typical; fewer fleet hardware controls",
  },
  {
    area: "Dock & Port Standardization",
    commercial: "Reliable USB-C / Thunderbolt docks, RJ45 ethernet on many 14 to 15 inch models",
    consumer: "Fewer ports; inconsistent external dual-display docking behavior",
  },
];

const faqs = [
  {
    question: "Are commercial laptops worth the higher upfront invoice for a 10 to 50 seat team?",
    answer:
      "For daily travelling staff and 3 to 5 year retention cycles, lower hinge failure rates, on-site OEM warranty visits, and spare part availability usually outweigh the lower upfront sticker price of consumer laptops.",
  },
  {
    question: "When does a consumer or entry laptop still make sense?",
    answer:
      "Light fixed-desk reception systems, temporary training rooms, or single home-office setups with tight upfront budgets can use entry models as long as buyers confirm RAM/SSD upgrade slots and Windows edition upfront.",
  },
  {
    question: "Do corporate orders include GST HSN 8471 invoicing and pan-India delivery?",
    answer:
      "Yes. All new Dell, HP, Lenovo, and Apple business laptops ship across India from Fort, Mumbai with HSN 8471 GST tax invoices and serial-number asset sheets.",
  },
];

export default function CommercialVsConsumerLaptopsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Commercial vs Consumer Laptops for Fleets in India",
        description:
          "Comparison of business laptop lines (Dell Latitude, Lenovo ThinkPad, HP EliteBook) versus consumer models covering hinges, warranty, spares, and docking.",
        datePublished: "2026-12-27",
        dateModified: "2026-12-27",
        author: { "@id": "https://www.lalanicomputers.com/#organization" },
        publisher: { "@id": "https://www.lalanicomputers.com/#organization" },
        mainEntityOfPage: "https://www.lalanicomputers.com/products/computing/commercial-vs-consumer-laptops",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Corporate Computing", item: "https://www.lalanicomputers.com/products/computing" },
          { "@type": "ListItem", position: 3, name: "Commercial vs Consumer Laptops", item: "https://www.lalanicomputers.com/products/computing/commercial-vs-consumer-laptops" },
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
          <Link href="/products/computing" className="hover:text-primary transition-colors">Corporate Computing</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-primary">Commercial vs Consumer Laptops</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Commercial vs Consumer Laptops for Fleets</Typography>
            <Typography variant="lead" className="mb-5">
              Compare build quality, hinge design, OEM on-site warranty tiers, docking, and spare-part continuity before standardizing laptops across your company.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" scopeNote="Pan-India GST supply" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Commercial laptops such as Dell Latitude, Lenovo ThinkPad, and HP EliteBook differ from retail consumer models in hinge reinforcement, multi-year on-site warranty options, Windows Pro and TPM 2.0 readiness, dock standardization, and longer spare-part availability. They reduce fleet downtime across 3 to 5 year office replacement cycles.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl text-center mb-6">
              Fleet Comparison Matrix
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[680px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Criterion</th>
                    <th className="py-4 px-5 font-semibold">Commercial Fleet Series</th>
                    <th className="py-4 px-5 font-semibold">Consumer / Retail Series</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {compareRows.map((row) => (
                    <tr key={row.area} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary whitespace-nowrap">{row.area}</td>
                      <td className="py-4 px-5">{row.commercial}</td>
                      <td className="py-4 px-5">{row.consumer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10">
            <div className="flex items-center gap-3 mb-4">
              <Laptop className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-xl">Before Raising Your Purchase Order</Typography>
            </div>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {[
                "Confirm open RAM slots and M.2 NVMe upgradeability rather than ordering soldered base configurations.",
                "Match every laptop batch with Windows edition, HSN 8471 GST invoicing, and serial-number packing sheets.",
                "Standardize chargers and USB-C docks across one or two families so spares stay interchangeable.",
                "Compare 3-year OEM on-site warranty plans before locking unit pricing.",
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
          <Typography variant="h2" className="text-2xl mb-3">Compare Corporate Stock &amp; OEM Warranties</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Share team roles and quantity for a GST quotation on commercial laptops shipped pan-India.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/products/computing" className={buttonClasses({ variant: "primary" })}>
              Explore Corporate Computing
            </Link>
            <Link href="/contact" className={buttonClasses({ variant: "secondary", className: "bg-white" })}>
              Request Fleet Quote
            </Link>
          </div>
          <div className="mt-6 pt-5 border-t border-primary/10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold">
            <Link href="/products/computing/business-laptop-warranty-comparison-india" className="text-primary hover:underline">OEM Warranty &amp; GST Guide</Link>
            <Link href="/products/computing/leasing-vs-buying-corporate-laptops" className="text-primary hover:underline">Buying Outright vs Leasing</Link>
            <Link href="/products/computing/best-laptops-under-50000" className="text-primary hover:underline">Laptops Under ₹50,000</Link>
            <Link href="/solutions/repairs/repair-vs-replace-guide" className="text-primary hover:underline">Repair vs Replace Guide</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

