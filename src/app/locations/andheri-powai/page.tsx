import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Cpu, Laptop, Network, Wrench } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/locations/andheri-powai",
  title: "IT Services in Andheri, Goregaon & Powai | Lalani",
  description:
    "IT supply, custom workstations, Wi-Fi 6 cabling, AMC & doorstep repairs for Andheri, Marol, Goregaon & Powai offices, dispatched from Fort, Mumbai HQ.",
});

const corridorZones = [
  "Andheri East, Marol, Chakala & MIDC",
  "Andheri West & Veera Desai Studios",
  "Goregaon East (Nesco / Nirlon Corridor)",
  "Powai & Hiranandani Business Park",
];

const westernHighlights = [
  "Pull 15% extra Cat6 or Cat6A drops so fast-growing SaaS and agency teams do not reopen ceilings when adding seats.",
  "Size high-VRAM GPU workstations and quiet towers for AI, VFX, editing, and architecture studios in Andheri West and Powai.",
  "Configure VLAN-separated studio, guest, and production networks backed by dual-WAN firewalls to protect active uploads.",
  "Pair fleet laptops with scheduled doorstep pickup across western suburbs for SSD upgrades, hinges, and battery swaps.",
];

const faqs = [
  {
    question: "Does Lalani Computers have a physical office in Andheri or Powai?",
    answer:
      "No. Our only office is located at 59, Janmabhoomi Marg, Kala Ghoda, Fort, Mumbai 400001. Hardware dispatch, on-site AMC engineers, and laptop pickups for Andheri, Goregaon, and Powai run from Fort.",
  },
  {
    question: "How quickly do AMC engineers cover Andheri, Goregaon, and Powai?",
    answer:
      "Corporate AMC clients in Andheri, Goregaon, and Powai target same or next business day on-site visits, depending on call time and slot availability.",
  },
  {
    question: "Can you ship custom workstations or office laptops to our remote teams outside Mumbai?",
    answer:
      "Yes. Custom PC builds, corporate laptops, servers, networking equipment, software, and office setups ship pan-India with GST invoicing. Doorstep and on-site repairs stay scoped to Mumbai MMR.",
  },
];

export default function AndheriPowaiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "IT Hardware, Custom Workstations, Repair & AMC for Andheri, Goregaon & Powai",
        provider: { "@id": "https://www.lalanicomputers.com/#localbusiness" },
        areaServed: ["Andheri East", "Andheri West", "Marol", "Goregaon", "Powai", "Mumbai"],
        url: "https://www.lalanicomputers.com/locations/andheri-powai",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://www.lalanicomputers.com/locations" },
          { "@type": "ListItem", position: 3, name: "Andheri, Goregaon & Powai", item: "https://www.lalanicomputers.com/locations/andheri-powai" },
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
          <span className="text-primary">Andheri, Goregaon &amp; Powai</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">
              IT Hardware, Workstations &amp; AMC for Andheri, Goregaon &amp; Powai
            </Typography>
            <Typography variant="lead">
              Built for SaaS offices, media studios, BPO floors, and expanding SMEs across Mumbai&apos;s western business corridor, dispatched from our only office at Kala Ghoda, Fort, Mumbai 400001.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={buttonClasses({ size: "lg" })}>Request a Quote</Link>
              <Link href="/solutions/custom-pc-builds" className={buttonClasses({ variant: "secondary", size: "lg" })}>Custom Workstation Builds</Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Offices in Marol, Andheri West, Goregaon, and Powai regularly mix developer laptops, shared NAS editing storage, and multi-floor Wi-Fi 6. We supply tested hardware with GST invoicing from Fort HQ, handle Mumbai MMR repairs via scheduled pickup, and ship all non-repair IT orders pan-India.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-warm-bg1/50 rounded-3xl p-8 border border-primary/10 space-y-5">
            <Typography variant="h2" className="text-2xl text-primary">Western Corridor Priorities</Typography>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {westernHighlights.map((note) => (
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
              { icon: <Cpu className="w-6 h-6" />, title: "Custom PC & AI Workstations", desc: "Stress-tested 24 hours with sealed OEM components for CAD, Blender, editing, and local LLM workloads.", href: "/solutions/custom-pc-builds", cta: "View Build Tiers" },
              { icon: <Network className="w-6 h-6" />, title: "Expansion Cabling & Wi-Fi 6", desc: "Pure copper Cat6/Cat6A drops, PoE+ switching, and multi-floor racks sized with a 15% buffer.", href: "/solutions/office-network-setup-india#bom-estimator", cta: "Open BOM Estimator" },
              { icon: <Laptop className="w-6 h-6" />, title: "Startup & Team Laptops", desc: "Dell, HP, Lenovo, and Apple business fleets with GST billing and optional RAM/SSD upgrades.", href: "/products/computing", cta: "Browse Computing" },
              { icon: <Wrench className="w-6 h-6" />, title: "Doorstep Repair Pickup", desc: "Scheduled pickup for laptops, hinges, SSD upgrades, MacBooks, and office desktop faults in MMR.", href: "/repair", cta: "Book Repair" },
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
          <Link href="/locations/bkc-lower-parel" className="text-primary hover:underline">BKC &amp; Lower Parel</Link>
          <Link href="/locations/thane-navi-mumbai" className="text-primary hover:underline">Thane &amp; Navi Mumbai</Link>
          <Link href="/repair/macbook-repair-mumbai" className="text-primary hover:underline">MacBook Repair Mumbai</Link>
          <Link href="/solutions/custom-pc-builds/video-editing-workstations" className="text-primary hover:underline">4K Video Editing Builds</Link>
        </div>
      </Section>
    </>
  );
}

