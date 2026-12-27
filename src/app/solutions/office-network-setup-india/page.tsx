import React from "react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { CheckCircle2, Network, Wifi, Shield } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { NetworkBomEstimator } from "@/components/tools/NetworkBomEstimator";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/office-network-setup-india",
  title: "Office Network Setup Company India | Survey & BOM",
  description:
    "Turnkey office LAN, Cat6/fiber cabling, Wi-Fi 6 & Fortinet/Sophos firewalls across Mumbai & India. Get a floor-plan network design & BOM quote.",
});

const deliverables = [
  "Structured CAT6/Fiber Cabling",
  "High-Density Wi-Fi (WLAN) Setup",
  "Managed Switching & Routing",
  "Firewall & Network Security UTMs",
  "Zero-Downtime Configuration"
];

const networkSizingRows = [
  {
    seats: "10-20 Seats",
    switching: "1x 24-Port Gigabit PoE+ Managed Switch",
    wifi: "2x Wi-Fi 6 Ceiling Access Points",
    firewall: "Entry UTM Firewall (FortiGate / Sophos)",
    cabling: "Cat6 Patch Panel, Wall Rack & Testing",
    timeline: "2-3 Days",
  },
  {
    seats: "25-50 Seats",
    switching: "2x 24/48-Port PoE+ Managed Switches (VLAN-ready)",
    wifi: "3-5x High-Density Wi-Fi 6 APs",
    firewall: "Mid-Range UTM with Dual-WAN Failover",
    cabling: "Structured Cat6, Floor Rack & Labeling",
    timeline: "4-6 Days",
  },
  {
    seats: "50-100 Seats",
    switching: "Stackable L2+/L3 Core & Access Switches (10G SFP+)",
    wifi: "6-10x Controller-Managed Wi-Fi 6 APs",
    firewall: "High-Throughput HA-Ready Firewall & VPN",
    cabling: "Cat6A / Fiber Uplink, 24U-42U Rack & UPS",
    timeline: "1-2 Weeks",
  },
  {
    seats: "100+ Seats / Multi-Floor",
    switching: "Redundant L3 Core with Floor-Wise PoE+ Access Stacks",
    wifi: "Heatmap-Engineered Enterprise WLAN Roaming",
    firewall: "Active-Passive HA Firewall Cluster & Segmentation",
    cabling: "Multi-Floor Fiber Backbone, Fluke-Tested Drops",
    timeline: "2-4 Weeks",
  },
];

export default function OfficeNetworkSetupPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Corporate Office Network Setup & Structured Cabling",
    "serviceType": "Office Network Design, Structured Cabling, Enterprise Wi-Fi & Firewall Deployment",
    "provider": {
      "@id": "https://www.lalanicomputers.com/#localbusiness"
    },
    "areaServed": ["Mumbai", "Navi Mumbai", "Thane", "India"],
    "url": "https://www.lalanicomputers.com/solutions/office-network-setup-india",
    "description": "Turnkey corporate LAN/WAN, Cat6 and fiber cabling, high-density Wi-Fi 6, managed switching, and Fortinet/Sophos firewall deployments."
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
      { "@type": "ListItem", "position": 2, "name": "Solutions", "item": "https://www.lalanicomputers.com/solutions" },
      { "@type": "ListItem", "position": 3, "name": "Office Network Setup", "item": "https://www.lalanicomputers.com/solutions/office-network-setup-india" }
    ]
  };

  const estimatorSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Office Network BOM Estimator",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "url": "https://www.lalanicomputers.com/solutions/office-network-setup-india#bom-estimator",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR"
    },
    "provider": {
      "@id": "https://www.lalanicomputers.com/#organization"
    },
    "description": "Free interactive estimator to draft Cat6/Cat6A drop counts, PoE+ switches, Wi-Fi 6 access points, firewall class, and rack sizing for Indian offices."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What does your end-to-end office network setup include?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our turnkey service includes network topology design, structured CAT6/Fiber cabling, hardware procurement (switches, routers, firewalls, access points), physical installation, and final configuration for reliable LAN and Wi-Fi coverage."
        }
      },
      {
        "@type": "Question",
        "name": "Which brands of networking equipment do you use?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We partner with leading networking giants to provide enterprise-grade reliability. This includes Cisco, Aruba, Fortinet, Ubiquiti (UniFi), TP-Link Omada, and Sophos for firewall security."
        }
      },
      {
        "@type": "Question",
        "name": "Can you design and cable a budget-friendly office network for startups or small offices in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. For 10 to 50 seat startups and small offices, we size pure-copper Cat6 drops, PoE+ managed switches, ceiling Wi-Fi 6 access points, and an entry UTM firewall so you avoid consumer-router dropouts and rework during expansion."
        }
      },
      {
        "@type": "Question",
        "name": "Can you manage multi-floor structured cabling for large corporate offices?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We have executed complex structural cabling and high-density Wi-Fi deployments across multi-floor corporate campuses, manufacturing plants, and educational institutes."
        }
      }
    ]
  };

  const faqItems = [
    {
      question: "What does your end-to-end office network setup include?",
      answer: "Our turnkey service includes network topology design, structured CAT6/Fiber cabling, hardware procurement (switches, routers, firewalls, access points), physical installation, and final configuration for reliable LAN and Wi-Fi coverage."
    },
    {
      question: "Which brands of networking equipment do you use?",
      answer: "We partner with leading networking giants to provide enterprise-grade reliability. This includes Cisco, Aruba, Fortinet, Ubiquiti (UniFi), TP-Link Omada, and Sophos for firewall security."
    },
    {
      question: "Can you design and cable a budget-friendly office network for startups or small offices in India?",
      answer: "Yes. For 10 to 50 seat startups and small offices, we size pure-copper Cat6 drops, PoE+ managed switches, ceiling Wi-Fi 6 access points, and an entry UTM firewall so you avoid consumer-router dropouts and rework during expansion."
    },
    {
      question: "Can you manage multi-floor structured cabling for large corporate offices?",
      answer: "Yes. We have executed complex structural cabling and high-density Wi-Fi deployments across multi-floor corporate campuses, manufacturing plants, and educational institutes."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(estimatorSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-warm-bg1 border-b border-primary/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/solutions" className="hover:text-primary transition-colors">Solutions</Link>
          <span>/</span>
          <span className="text-primary truncate max-w-[200px] md:max-w-none">Office Network Setup</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Office Network Setup Company India</Typography>
            <Typography variant="lead">
              We design, cable, and configure corporate LAN/WAN networks, high-density Wi-Fi 6, and hardware firewalls for new offices and branch expansions across Mumbai and India.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <a href="#bom-estimator" className={buttonClasses({ size: "lg" })}>Draft Your Network BOM</a>
              <Link href="/contact" className={buttonClasses({ variant: "secondary", size: "lg" })}>Request a Site Survey</Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Lalani Computers handles end-to-end office network setups from Fort, Mumbai for 10 to 250+ seat workplaces across India. We pull 100% solid pure copper Cat6 or Cat6A drops (zero CCA), terminate labeled patch panels, configure managed PoE+ switches with guest VLANs, deploy ceiling Wi-Fi 6 access points, and verify links with Fluke testing before handover.
          </p>
        </div>
      </section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <FadeIn direction="left">
              <Typography variant="h2" className="mb-6">Building the Backbone of Your Business</Typography>
              <Typography variant="body" className="mb-8 text-text-dark/80">
                A fast, secure, and reliable network is non-negotiable. Whether you are moving into a new space or upgrading aging infrastructure, we provide end-to-end solutions.
              </Typography>
              <ul className="space-y-4">
                {deliverables.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-success mr-3 flex-shrink-0 mt-0.5" />
                    <Typography variant="body" className="font-medium">{item}</Typography>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
          <div className="flex-1 w-full bg-warm-bg1 p-8 rounded-3xl border border-primary/10 shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
            <FadeIn direction="right" className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                  <Network className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Wired Infrastructure</Typography>
                  <Link href="/products/networking-security" className="text-primary text-sm font-semibold hover:underline">Explore Switches →</Link>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                  <Wifi className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Wireless Coverage</Typography>
                  <Link href="/products/networking-security" className="text-primary text-sm font-semibold hover:underline">Explore Access Points →</Link>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                  <Shield className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Secure by Design</Typography>
                  <Link href="/products/software" className="text-primary text-sm font-semibold hover:underline">Explore Firewalls →</Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <Typography variant="h2" className="mb-4">Office Network Sizing & Sample BOM</Typography>
              <Typography variant="lead">
                Typical hardware architecture by headcount. Every final Bill of Materials (BOM) is customized after reviewing your floor plan, wall construction, and ISP handoff.
              </Typography>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-primary text-white text-sm">
                    <th className="py-4 px-5 font-semibold">Office Size</th>
                    <th className="py-4 px-5 font-semibold">Switching</th>
                    <th className="py-4 px-5 font-semibold">Wi-Fi 6 Coverage</th>
                    <th className="py-4 px-5 font-semibold">Firewall / UTM</th>
                    <th className="py-4 px-5 font-semibold">Cabling Scope</th>
                    <th className="py-4 px-5 font-semibold">Typical Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-sm text-text-dark/85">
                  {networkSizingRows.map((row) => (
                    <tr key={row.seats} className="hover:bg-warm-bg1/60 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary whitespace-nowrap">{row.seats}</td>
                      <td className="py-4 px-5">{row.switching}</td>
                      <td className="py-4 px-5">{row.wifi}</td>
                      <td className="py-4 px-5">{row.firewall}</td>
                      <td className="py-4 px-5">{row.cabling}</td>
                      <td className="py-4 px-5 font-medium whitespace-nowrap">{row.timeline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-text-dark/60 mt-4 text-center">
              All deployments can be bundled with <Link href="/products/networking-security" className="text-primary hover:underline font-medium">enterprise switches, access points, and firewalls</Link>, <Link href="/solutions/networking-wifi" className="text-primary hover:underline font-medium">managed Wi-Fi 6/6E heatmapping</Link>, and post-handover <Link href="/solutions/amc-support" className="text-primary hover:underline font-medium">network LAN AMC support</Link>.
            </p>
          </FadeIn>
        </div>
      </Section>

      <section id="bom-estimator" className="scroll-mt-24 py-16 bg-white border-t border-primary/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 space-y-10">
          <div className="text-center max-w-3xl mx-auto">
            <Typography variant="h2" className="mb-3">Interactive Office Network BOM Estimator</Typography>
            <Typography variant="lead">
              Adjust seat count, floor area, and partitions to draft switch, AP, cabling, and firewall quantities before requesting a formal GST quotation.
            </Typography>
          </div>
          <NetworkBomEstimator />
          <div className="bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10">
            <Typography variant="h3" className="text-lg mb-4 text-primary">Structured Cabling Quality Checklist (Zero CCA)</Typography>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-text-dark/85">
              {[
                "100% solid bare copper Cat6 or Cat6A only; no Copper-Clad Aluminum (CCA) reels",
                "Separate pathways from heavy AC and electrical trays to limit interference",
                "Numbered patch panels and rack dressing with color-coded uplink patch cords",
                "Fluke continuity and link certification report submitted before false ceilings close",
              ].map((check) => (
                <div key={check} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span>{check}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <FadeIn>
            <Typography variant="h2" className="mb-4">Frequently Asked Questions</Typography>
            <Typography variant="lead">Common questions about our office networking solutions.</Typography>
          </FadeIn>
        </div>
        <FadeIn delay={0.2} direction="up">
          <FAQAccordion items={faqItems} />
        </FadeIn>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="p-8 md:p-12 bg-white border border-primary/10 shadow-lg rounded-2xl flex flex-col items-center text-center max-w-3xl mx-auto">
              <Typography variant="h2" className="mb-4">Need a Network Design & Quote?</Typography>
              <Typography variant="body" className="text-text-dark/80 mb-8 max-w-xl">
                Share your office floor plan or headcount with us, and our network engineers will prepare a clean topology and itemized BOM.
              </Typography>
              <a 
                href={`https://wa.me/919323332850?text=${encodeURIComponent(`Hi, I am looking for office network setup and Wi-Fi installation. Can we schedule a site survey or discuss a quote?`)}`} 
                target="_blank" 
                rel="noopener noreferrer" className={buttonClasses({ variant: "whatsapp", size: "lg", className: "flex items-center gap-2 text-lg" })}>
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                  Get a Custom Network Design & Quote
                </a>
            </div>
          </FadeIn>
        </div>
      </Section>
      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <Typography variant="h2" className="text-center mb-4">Related Guides</Typography>
            <Typography variant="lead" className="text-center mb-12 max-w-2xl mx-auto">
              Read our expert advice on IT infrastructure.
            </Typography>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Office Networking Guide 2027", url: "/solutions/office-network-setup-india/networking-guide" },
              { title: "Cat6 vs Cat6A vs Fiber Guide (2027)", url: "/solutions/office-network-setup-india/cat6-vs-cat6a-vs-fiber" },
              { title: "Enterprise Wi-Fi Setup Guide", url: "/solutions/networking-wifi/wifi-setup-guide" },
              { title: "Mumbai Office Tower IT Readiness Guide", url: "/solutions/office-setup/mumbai-office-it-readiness-guide" },
              { title: "2027 Startup IT Checklist", url: "/solutions/office-setup/startup-checklist-2026" },
            ].map((guide, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link href={guide.url} className="block group bg-white rounded-xl p-6 border border-primary/10 hover:shadow-md hover:border-primary/30 transition-all">
                  <div className="flex items-center justify-between">
                    <Typography variant="h3" className="text-lg group-hover:text-primary transition-colors">{guide.title}</Typography>
                    <svg className="w-5 h-5 text-primary/50 group-hover:text-primary transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
