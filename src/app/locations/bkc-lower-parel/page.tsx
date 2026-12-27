import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Building2, Wrench, ShieldCheck, Laptop, Network } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/locations/bkc-lower-parel",
  title: "IT Services in BKC, Worli & Lower Parel | Lalani",
  description:
    "Same-day IT dispatch from Fort HQ to BKC, Worli & Lower Parel: corporate laptops, Grade-A tower cabling, Wi-Fi 6, AMC & Mumbai doorstep repairs.",
});

const corridorZones = [
  "Bandra Kurla Complex (G-Block & E-Block)",
  "Lower Parel & Peninsula Corporate Park",
  "Worli & Prabhadevi Commercial Towers",
  "Dadar & Mahalaxmi Offices",
];

const towerRealities = [
  "Coordinate after-hours work permits, GST gate passes, and freight-lift slots 2 weeks before rack or conduit work starts.",
  "Plan tighter ceiling Wi-Fi 6 AP spacing around heavy floor-to-ceiling glass cabins so Teams and Zoom calls do not drop.",
  "Bring dual-ISP fiber feeds into a dual-WAN hardware firewall from basement telecom shafts during interior framing.",
  "Stage serialized laptop fleets and dock bundles off-site at Fort HQ so floor deployment happens in one quiet weekend window.",
];

const faqs = [
  {
    question: "Do you have a branch office in BKC or Lower Parel?",
    answer:
      "No. Our only physical office is at 59, Janmabhoomi Marg, Kala Ghoda, Fort, Mumbai 400001. We dispatch engineers, deliveries, and scheduled laptop pickups directly from Fort to BKC, Worli, and Lower Parel.",
  },
  {
    question: "What is your typical on-site AMC response target for BKC and Lower Parel?",
    answer:
      "Active corporate AMC clients in BKC, Worli, and Lower Parel target same-business-day on-site engineer response during working hours (Monday to Saturday, 10:00 AM to 7:00 PM IST).",
  },
  {
    question: "Can you supply multi-branch offices outside Mumbai along with our BKC headquarters?",
    answer:
      "Yes. All non-repair services including corporate laptops, servers, networking hardware, office setups, CCTV, software licenses, and colocation are available pan-India. Hardware repairs remain limited to Mumbai MMR.",
  },
];

export default function BkcLowerParelPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "IT Hardware, Networking, Repair & AMC for BKC, Worli & Lower Parel",
        provider: { "@id": "https://www.lalanicomputers.com/#localbusiness" },
        areaServed: ["Bandra Kurla Complex", "Lower Parel", "Worli", "Prabhadevi", "Dadar", "Mumbai"],
        url: "https://www.lalanicomputers.com/locations/bkc-lower-parel",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://www.lalanicomputers.com/locations" },
          { "@type": "ListItem", position: 3, name: "BKC, Worli & Lower Parel", item: "https://www.lalanicomputers.com/locations/bkc-lower-parel" },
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
          <Link href="/locations" className="hover:text-primary transition-colors">Service Areas</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-primary">BKC, Worli &amp; Lower Parel</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">
              IT Hardware, Networking &amp; AMC for BKC, Worli &amp; Lower Parel
            </Typography>
            <Typography variant="lead">
              Dispatched from our only office at Fort, Mumbai, our team supports finance, consulting, legal, and media offices across BKC, Lower Parel, Worli, and Prabhadevi with same-business-day on-site targets and GST-compliant supply.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={buttonClasses({ size: "lg" })}>Request a Quote</Link>
              <Link href="/solutions/amc-support#amc-planner" className={buttonClasses({ variant: "secondary", size: "lg" })}>Plan BKC AMC Scope</Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Grade-A towers in BKC and Lower Parel enforce tight drilling hours, vendor gate passes, and glass-heavy layouts. We pre-stage Dell, HP, Lenovo, and Cisco hardware at our Fort, Mumbai headquarters so weekend installs finish cleanly, and support non-repair branch rollouts across India.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-warm-bg1/50 rounded-3xl p-8 border border-primary/10 space-y-5">
            <div className="flex items-center gap-2.5 text-primary">
              <Building2 className="w-6 h-6" />
              <Typography variant="h2" className="text-2xl">Corridor Deployment Notes</Typography>
            </div>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {towerRealities.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-primary/10">
              <p className="text-xs font-semibold text-primary mb-2">Covered Business Pockets</p>
              <ul className="space-y-1.5 text-sm text-text-dark/80">
                {corridorZones.map((z) => (
                  <li key={z}>{z}</li>
                ))}
              </ul>
              <p className="text-xs text-text-dark/65 mt-4">
                Only office: 59, Janmabhoomi Marg, Kala Ghoda, Fort, Mumbai 400001. Hardware repairs operate across Mumbai MMR; all other IT services ship pan-India.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { icon: <Laptop className="w-6 h-6" />, title: "Corporate Laptop Fleets", desc: "Pre-imaged Dell Latitude, ThinkPad, EliteBook, and MacBook rollouts with HSN 8471 GST invoicing.", href: "/products/computing", cta: "View Computing" },
              { icon: <Network className="w-6 h-6" />, title: "Tower Cabling & Wi-Fi 6", desc: "Pure copper Cat6/Cat6A, rack dressing, dual-WAN firewalls, and RF heatmapping for glass cabins.", href: "/solutions/office-network-setup-india#bom-estimator", cta: "Open BOM Estimator" },
              { icon: <ShieldCheck className="w-6 h-6" />, title: "Same-Day Target AMC", desc: "Scheduled preventative maintenance and dedicated escalation for BFSI, agency, and legal offices.", href: "/solutions/amc-support", cta: "Explore AMC" },
              { icon: <Wrench className="w-6 h-6" />, title: "Doorstep Repair Pickup", desc: "Out-of-warranty laptop screens, batteries, hinges, SSD upgrades, and server triage across Mumbai MMR.", href: "/repair", cta: "Book Repair" },
            ].map((svc) => (
              <div key={svc.title} className="bg-white rounded-2xl p-6 border border-primary/10 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    {svc.icon}
                  </div>
                  <Typography variant="h3" className="text-lg mb-2">{svc.title}</Typography>
                  <p className="text-sm text-text-dark/75 leading-relaxed mb-5">{svc.desc}</p>
                </div>
                <Link href={svc.href} className="text-sm font-semibold text-primary hover:underline">
                  {svc.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section variant="light" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mb-8">Frequently Asked Questions</Typography>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <Section variant="white" className="py-12 border-t border-primary/10">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
          <Link href="/locations" className="text-primary hover:underline">All Service Areas</Link>
          <Link href="/locations/fort-south-mumbai" className="text-primary hover:underline">Fort &amp; South Mumbai</Link>
          <Link href="/locations/andheri-powai" className="text-primary hover:underline">Andheri &amp; Powai</Link>
          <Link href="/locations/thane-navi-mumbai" className="text-primary hover:underline">Thane &amp; Navi Mumbai</Link>
          <Link href="/solutions/office-setup/mumbai-office-it-readiness-guide" className="text-primary hover:underline">Mumbai Tower Readiness Guide</Link>
        </div>
      </Section>
    </>
  );
}

