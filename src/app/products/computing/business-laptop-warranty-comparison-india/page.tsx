import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { ChevronRight, CheckCircle2, FileText } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/products/computing/business-laptop-warranty-comparison-india",
  title: "Business Laptop Warranty & GST Guide India (2027)",
  description:
    "Compare Dell ProSupport, Lenovo Premier Support, HP Care Pack & AppleCare for Indian teams. Includes HSN 8471, 18% GST ITC & pre-imaging checklist.",
  type: "article",
});

const warrantyRows = [
  {
    program: "Dell ProSupport",
    brands: "Latitude, Precision, OptiPlex",
    dispatch: "Direct engineer phone line + next-business-day on-site (where serviceable)",
    accidental: "Optional Accidental Damage add-on",
    bestFor: "Finance, BFSI & multi-branch fleets wanting consistent NBD on-site dispatch",
  },
  {
    program: "Lenovo Premier Support",
    brands: "ThinkPad, ThinkBook, ThinkCentre",
    dispatch: "Dedicated technician queue + on-site parts & labor coverage",
    accidental: "Optional Accidental Damage Protection (ADP)",
    bestFor: "Developers, sales travelers & teams standardized on ThinkPad hardware",
  },
  {
    program: "HP Care Pack",
    brands: "EliteBook, ProBook, ZBook, ProDesk",
    dispatch: "Extended 3-year or 4-year on-site support tiers beyond base warranty",
    accidental: "Optional ADP + Defective Media Retention",
    bestFor: "Enterprises pairing desktops, laptops, and HP printers under one vendor desk",
  },
  {
    program: "AppleCare for Enterprise",
    brands: "MacBook Air, MacBook Pro, Mac Studio",
    dispatch: "Authorized Apple service centers + enterprise IT support workflows",
    accidental: "Included incident allowance per plan terms",
    bestFor: "Product, design, and engineering teams operating mixed macOS fleets",
  },
];

const procurementChecks = [
  {
    title: "Verify HSN 8471 & Buyer GSTIN",
    desc: "Ensure the quotation and tax invoice carry your legal company name, billing GSTIN, place of supply, and HSN 8471 so finance can claim 18% GST Input Tax Credit cleanly.",
  },
  {
    title: "Separate Serial-Number Asset Sheet",
    desc: "Request an Excel sheet mapping each laptop serial number, service tag, RAM/SSD spec, and warranty end date before signing the delivery challan.",
  },
  {
    title: "Confirm Commercial vs. Consumer SKU",
    desc: "Retail consumer SKUs may carry depot carry-in warranties only. Commercial Latitude, ThinkPad, and EliteBook models support NBD on-site upgrades and TPM 2.0/vPro features.",
  },
  {
    title: "Pre-Imaging & Dock Matching",
    desc: "If deploying 10+ seats, align USB-C/Thunderbolt dock wattage and Windows Pro imaging before dispatch so new hires are productive on Day 1.",
  },
  {
    title: "Plan Post-Warranty Transition",
    desc: "Around Year 3, compare OEM extension quotes against a local Mumbai corporate AMC or targeted SSD/RAM upgrades to prevent sudden budget spikes.",
  },
];

const faqs = [
  {
    question: "Can Indian businesses claim 18% GST Input Tax Credit on bulk laptop orders?",
    answer:
      "Yes, eligible GST-registered businesses using laptops for business purposes can generally claim Input Tax Credit against a compliant HSN 8471 tax invoice carrying their company GSTIN. Always confirm accounting treatment with your chartered accountant.",
  },
  {
    question: "Is 3-year on-site warranty worth adding over the standard 1-year base warranty?",
    answer:
      "For corporate laptops used daily by staff, upgrading to a 3-year commercial on-site plan usually saves downtime and avoids unexpected motherboard or display bills during years 2 and 3.",
  },
  {
    question: "What does Defective Media Retention (Keep Your Hard Drive) cover?",
    answer:
      "On supported Dell, Lenovo, and HP commercial plans, it lets regulated organizations such as BFSI or legal firms keep a failed SSD for internal destruction while still receiving a warranty replacement drive.",
  },
  {
    question: "Does Lalani Computers handle warranty claims or post-warranty repairs?",
    answer:
      "We supply authorized OEM commercial units with valid manufacturer warranties and assist corporate clients with escalation. For out-of-warranty laptops, our Fort, Mumbai desk handles doorstep repair and AMC.",
  },
];

export default function BusinessLaptopWarrantyGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "datePublished": "2026-12-26",
        "dateModified": "2026-12-27",
        headline: "Business Laptop Warranty & GST Comparison for India (2027)",
        description:
          "Compare Dell ProSupport, Lenovo Premier Support, HP Care Pack, and AppleCare for Indian businesses plus HSN 8471 GST invoicing and serial-sheet procurement checks.",
        author: { "@id": "https://www.lalanicomputers.com/#organization" },
        publisher: { "@id": "https://www.lalanicomputers.com/#organization" },
        mainEntityOfPage: "https://www.lalanicomputers.com/products/computing/business-laptop-warranty-comparison-india",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Products", item: "https://www.lalanicomputers.com/products" },
          { "@type": "ListItem", position: 3, name: "Computing", item: "https://www.lalanicomputers.com/products/computing" },
          { "@type": "ListItem", position: 4, name: "Warranty & GST Comparison", item: "https://www.lalanicomputers.com/products/computing/business-laptop-warranty-comparison-india" },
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
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link href="/products/computing" className="hover:text-primary transition-colors">Computing</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-primary">Warranty &amp; GST Guide</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">
              Business Laptop Warranty &amp; GST Guide (India)
            </Typography>
            <Typography variant="lead">
              Compare Dell ProSupport, Lenovo Premier Support, HP Care Pack, and AppleCare alongside the exact GST invoicing and serial-sheet checks Indian procurement teams verify before raising a PO.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" className="mt-4" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            In India, commercial laptops under Dell ProSupport, Lenovo Premier Support, and HP Care Pack give faster on-site parts dispatch than carry-in consumer warranties, while AppleCare covers MacBook fleets through authorized centers. Before paying, always verify HSN 8471, your company GSTIN, warranty tier on the quote, and serial-number asset sheets.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-14">
          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl mb-6 text-center">
              OEM Commercial Warranty Matrix
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[740px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Support Program</th>
                    <th className="py-4 px-5 font-semibold">Commercial Series</th>
                    <th className="py-4 px-5 font-semibold">Service Model</th>
                    <th className="py-4 px-5 font-semibold">Accidental Cover</th>
                    <th className="py-4 px-5 font-semibold">Best Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {warrantyRows.map((row) => (
                    <tr key={row.program} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary whitespace-nowrap">{row.program}</td>
                      <td className="py-4 px-5">{row.brands}</td>
                      <td className="py-4 px-5">{row.dispatch}</td>
                      <td className="py-4 px-5">{row.accidental}</td>
                      <td className="py-4 px-5">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-text-dark/65 mt-3 text-center">
              Exact SLA response zones and add-on eligibility vary by model SKU and pin code; confirm coverage on your formal quotation before PO approval.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-2xl">
                5-Point B2B PO &amp; GST ITC Checklist
              </Typography>
            </div>
            <div className="space-y-4">
              {procurementChecks.map((item) => (
                <div key={item.title} className="bg-warm-bg1/40 rounded-2xl p-5 border border-primary/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <Typography variant="h3" className="text-base mb-1">{item.title}</Typography>
                    <p className="text-sm text-text-dark/80 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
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
          <Typography variant="h2" className="text-2xl mb-3">Compare Corporate Laptops &amp; Support Options</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6 max-w-2xl mx-auto">
            Send us your target specs or headcount and receive a clean HSN 8471 GST quotation with exact OEM warranty tiers listed.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/products/computing" className={buttonClasses()}>Corporate Laptops &amp; Desktops</Link>
            <Link href="/products/computing/best-laptops-under-50000" className={buttonClasses({ variant: "secondary" })}>Under ₹50,000 Picks</Link>
            <Link href="/products/computing/leasing-vs-buying-corporate-laptops" className={buttonClasses({ variant: "secondary" })}>Leasing vs. Buying</Link>
            <Link href="/clients/industries/bfsi" className={buttonClasses({ variant: "secondary" })}>BFSI IT Solutions</Link>
            <Link href="/solutions/amc-support/amc-checklist" className={buttonClasses({ variant: "secondary" })}>2027 IT AMC Checklist</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
