import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Server, ShieldCheck, Network, Wrench } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/locations/thane-navi-mumbai",
  title: "IT Services in Thane & Navi Mumbai | AMC & Servers",
  description:
    "IT supply, fiber networking, PoE CCTV, server colocation & next-day AMC for Thane, Vashi, Mahape & Belapur, dispatched from Fort, Mumbai HQ.",
});

const corridorZones = [
  "Thane West, Ghodbunder Road & Wagle Estate",
  "Vashi, Sanpada & Turbhe Offices",
  "Mahape, Millennium Business Park & Airoli",
  "CBD Belapur, Kharghar & Taloja Warehouses",
];

const regionNotes = [
  "Connect wide floor plates, plants, and warehouse offices with fiber uplinks between racks instead of stretching copper past 90m.",
  "Deploy IP67 outdoor PoE cameras, isolated surveillance VLANs, and 90-day NVR retention for entry gates and loading bays.",
  "Coordinate Tier III/IV server colocation hardware, rack mounting, and periodic audits around Mahape and Airoli data centers.",
  "Bundle branch desktops, printers, online UPS units, and scheduled AMC visits under one GST vendor account.",
];

const faqs = [
  {
    question: "Do you have a branch office in Thane or Navi Mumbai?",
    answer:
      "No. Our only physical office is at 59, Janmabhoomi Marg, Kala Ghoda, Fort, Mumbai 400001. Dispatch of hardware, engineers, and laptop pickups for Thane and Navi Mumbai is coordinated from Fort.",
  },
  {
    question: "What on-site AMC SLA applies to Thane and Navi Mumbai?",
    answer:
      "Active corporate AMC contracts in Thane and Navi Mumbai target next-business-day on-site visits with remote triage available during working hours (Monday to Saturday, 10:00 AM to 7:00 PM IST).",
  },
  {
    question: "Can you supply multi-site warehouses or branch offices across India?",
    answer:
      "Yes. All non-repair IT supply, servers, storage, colocation, office networking, CCTV, printers, and software licenses are available pan-India. Hardware repairs stay within Mumbai MMR.",
  },
];

export default function ThaneNaviMumbaiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "IT Hardware, Servers, Colocation, CCTV & AMC for Thane & Navi Mumbai",
        provider: { "@id": "https://www.lalanicomputers.com/#localbusiness" },
        areaServed: ["Thane", "Wagle Estate", "Vashi", "Mahape", "Airoli", "Belapur", "Navi Mumbai"],
        url: "https://www.lalanicomputers.com/locations/thane-navi-mumbai",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://www.lalanicomputers.com/locations" },
          { "@type": "ListItem", position: 3, name: "Thane & Navi Mumbai", item: "https://www.lalanicomputers.com/locations/thane-navi-mumbai" },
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
          <span className="text-primary">Thane &amp; Navi Mumbai</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">
              IT Hardware, Servers &amp; AMC for Thane &amp; Navi Mumbai
            </Typography>
            <Typography variant="lead">
              Supporting corporate campuses, logistics sites, manufacturing units, and colocation racks across Thane, Vashi, Mahape, Airoli, and Belapur from our only office at Fort, Mumbai 400001.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={buttonClasses({ size: "lg" })}>Request a Quote</Link>
              <Link href="/solutions/server-colocation-mumbai" className={buttonClasses({ variant: "secondary", size: "lg" })}>Server Colocation Mumbai</Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Thane and Navi Mumbai sites often combine large industrial floor plates, outdoor PoE surveillance, and rack hardware inside Mahape or Airoli facilities. Our Fort HQ dispatches hardware and next-business-day AMC visits across MMR, while supplying non-repair IT orders pan-India.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-warm-bg1/50 rounded-3xl p-8 border border-primary/10 space-y-5">
            <Typography variant="h2" className="text-2xl text-primary">Thane &amp; Navi Mumbai Notes</Typography>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {regionNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-primary/10">
              <p className="text-xs font-semibold text-primary mb-2">Covered Industrial &amp; IT Belts</p>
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
              { icon: <Server className="w-6 h-6" />, title: "Servers, Storage & Colocation", desc: "Dell PowerEdge, HPE ProLiant, Synology/QNAP NAS, and Tier III/IV colocation rack setups.", href: "/solutions/storage-server-supplier-mumbai", cta: "Storage & Colocation" },
              { icon: <Network className="w-6 h-6" />, title: "Fiber Uplinks & PoE CCTV", desc: "Multi-building fiber links, outdoor IP cameras, isolated VLANs, and NVR retention sizing.", href: "/solutions/surveillance-security/cctv-buying-guide", cta: "CCTV & Biometric Guide" },
              { icon: <ShieldCheck className="w-6 h-6" />, title: "Next-Day On-Site AMC", desc: "Scheduled preventative maintenance for desktops, laptops, servers, printers, and plant LAN racks.", href: "/solutions/amc-support#amc-planner", cta: "Plan AMC Scope" },
              { icon: <Wrench className="w-6 h-6" />, title: "Mumbai MMR Repair Pickup", desc: "Scheduled pickup for business laptops, motherboard faults, switches, and server RAID triage.", href: "/repair", cta: "Book Repair" },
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
          <Link href="/locations/andheri-powai" className="text-primary hover:underline">Andheri &amp; Powai</Link>
          <Link href="/clients/industries/manufacturing" className="text-primary hover:underline">Manufacturing IT</Link>
        </div>
      </Section>
    </>
  );
}

