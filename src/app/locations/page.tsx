import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, MapPin, Truck, Globe, Wrench } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/locations",
  title: "IT Service Areas Mumbai MMR & Pan-India | Lalani",
  description:
    "Dispatched from our only office in Fort, Mumbai: hardware, networking, servers & colocation pan-India; doorstep repairs & on-site AMC across Mumbai MMR.",
});

const hubs = [
  {
    name: "Fort & South Mumbai",
    href: "/locations/fort-south-mumbai",
    zones: "Kala Ghoda, Nariman Point, Ballard Estate, Churchgate, CSMT, Colaba",
    sla: "2 to 4 business hours on-site AMC target",
    summary: "Home-court HQ dispatch on Janmabhoomi Marg for legal, CA, BFSI, and corporate offices.",
  },
  {
    name: "BKC, Worli & Lower Parel",
    href: "/locations/bkc-lower-parel",
    zones: "Bandra Kurla Complex, Lower Parel, Worli, Prabhadevi, Dadar",
    sla: "Same business day on-site AMC target",
    summary: "Grade-A tower cabling permits, glass-partition Wi-Fi 6 planning, and corporate fleet rollouts.",
  },
  {
    name: "Andheri, Goregaon & Powai",
    href: "/locations/andheri-powai",
    zones: "Andheri East/West, Marol, Chakala, Goregaon, Powai",
    sla: "Same or next business day AMC target",
    summary: "Structured expansion drops, custom AI/CAD workstations, and doorstep laptop pickup.",
  },
  {
    name: "Thane & Navi Mumbai",
    href: "/locations/thane-navi-mumbai",
    zones: "Thane West, Wagle Estate, Vashi, Mahape, Belapur, Airoli",
    sla: "Next business day on-site AMC target",
    summary: "Warehouse PoE CCTV, fiber uplinks across wide floor plates, and Mahape rack/colocation support.",
  },
];

export default function LocationsIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Lalani Computers Service Areas: Mumbai MMR & Pan-India",
        url: "https://www.lalanicomputers.com/locations",
        description:
          "Regional service hubs dispatched from Fort, Mumbai HQ for Mumbai MMR repairs and AMC, plus pan-India supply for hardware, networking, servers, and colocation.",
        mainEntity: { "@id": "https://www.lalanicomputers.com/#localbusiness" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://www.lalanicomputers.com/locations" },
        ],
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
          <span className="text-primary">Service Areas</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">
              Service Areas: Mumbai MMR &amp; Pan-India Supply
            </Typography>
            <Typography variant="lead">
              Our only physical office is at Kala Ghoda, Fort, Mumbai 400001. We run doorstep hardware repairs and on-site AMC across Mumbai MMR, while supplying every other IT hardware, networking, server, and colocation service nationwide across India.
            </Typography>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
          <div className="bg-white rounded-2xl p-5 border border-primary/10 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-text-dark">Single HQ Office</p>
              <p className="text-text-dark/75">59, Janmabhoomi Marg, Fort, Mumbai 400001 (no branch offices).</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-primary/10 flex items-start gap-3">
            <Wrench className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-text-dark">Hardware Repairs (Mumbai MMR)</p>
              <p className="text-text-dark/75">Doorstep pickup and corporate office visits across Mumbai, Thane, and Navi Mumbai.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-primary/10 flex items-start gap-3">
            <Globe className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-text-dark">All Other Services (Pan-India)</p>
              <p className="text-text-dark/75">Corporate laptops, servers, colocation, office networking, CCTV, AV, and software across India.</p>
            </div>
          </div>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto">
          <Typography variant="h2" className="text-center mb-10">Mumbai MMR Dispatch Corridors</Typography>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hubs.map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="group bg-warm-bg1/40 rounded-2xl p-7 border border-primary/10 hover:border-primary/35 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <Typography variant="h3" className="text-xl text-primary mb-2 group-hover:underline">
                    {hub.name}
                  </Typography>
                  <p className="text-xs font-semibold text-text-dark/65 mb-3">{hub.zones}</p>
                  <p className="text-sm text-text-dark/80 leading-relaxed mb-4">{hub.summary}</p>
                </div>
                <div className="pt-4 border-t border-primary/10 flex items-center justify-between text-xs font-semibold text-primary">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4" />
                    {hub.sla}
                  </span>
                  <span>View corridor details →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <Section variant="light" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <Typography variant="h2" className="text-2xl mb-3">Planning a Branch Rollout Outside Mumbai?</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Except for local laptop/hardware repairs (Mumbai MMR only), we supply corporate laptops, servers, storage, structured office networking, CCTV, printers, software licenses, and colocation coordination anywhere in India with GST invoicing.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className={buttonClasses({ size: "lg" })}>Request a Pan-India Quote</Link>
            <Link href="/solutions/office-network-setup-india#bom-estimator" className={buttonClasses({ variant: "secondary", size: "lg" })}>Open Network BOM Estimator</Link>
            <Link href="/repair" className={buttonClasses({ variant: "secondary", size: "lg" })}>Mumbai Repair Services</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

