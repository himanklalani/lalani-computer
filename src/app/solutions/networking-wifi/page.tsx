import React from "react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Wifi, ShieldCheck, Cable } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/networking-wifi",
  title: "Enterprise Wi-Fi & Managed WLAN India | Site Survey",
  description:
    "High-density Wi-Fi 6/6E, heatmapping, guest VLAN isolation & managed wireless LAN for offices, warehouses & campuses in Mumbai and India.",
});

const deliverables = [
  "High-density Enterprise Access Points (Wi-Fi 6/6E)",
  "Managed core and edge switches (PoE+)",
  "Next-generation Hardware Firewalls (UTM)",
  "Structured Cat6/Cat6A cabling and rack dressing",
  "VLAN segmentation and load balancing"
];

export default function NetworkingWifiPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Enterprise Wi-Fi 6/6E & Managed WLAN in Mumbai & India",
    "serviceType": "Predictive RF Heatmapping, Enterprise Access Point Deployment & Guest VLAN Isolation",
    "provider": {
      "@id": "https://www.lalanicomputers.com/#localbusiness"
    },
    "areaServed": ["Mumbai", "Navi Mumbai", "Thane", "India"],
    "url": "https://www.lalanicomputers.com/solutions/networking-wifi",
    "description": "High-density Wi-Fi 6/6E deployments, RF heatmapping, guest VLAN isolation, and managed wireless LAN support for offices, warehouses, and campuses."
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
      { "@type": "ListItem", "position": 2, "name": "Solutions", "item": "https://www.lalanicomputers.com/solutions" },
      { "@type": "ListItem", "position": 3, "name": "Enterprise Wi-Fi & WLAN", "item": "https://www.lalanicomputers.com/solutions/networking-wifi" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do you prevent 'spaghetti cabling' in office networks?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We follow strict structured cabling standards using 100% pure solid copper Cat6/Cat6A. Our engineers provide meticulous rack dressing, color-coded patching, and clear labeling for easy future maintenance."
        }
      },
      {
        "@type": "Question",
        "name": "Can you secure our office network with a hardware firewall?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We deploy Next-Generation Firewalls (NGFW) and UTM solutions from Fortinet and Sophos to protect your perimeter and enable secure remote VPN access."
        }
      },
      {
        "@type": "Question",
        "name": "How much does a corporate networking and Wi-Fi setup cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pricing depends entirely on your office square footage, user density, and routing complexity. We design scalable network architectures to fit your exact budget."
        }
      }
    ]
  };

  const faqItems = [
    {
      question: "How do you prevent 'spaghetti cabling' in office networks?",
      answer: "We follow strict structured cabling standards using 100% pure solid copper Cat6/Cat6A. Our engineers provide meticulous rack dressing, color-coded patching, and clear labeling for easy future maintenance."
    },
    {
      question: "Can you secure our office network with a hardware firewall?",
      answer: "Absolutely. We deploy Next-Generation Firewalls (NGFW) and UTM solutions from Fortinet and Sophos to protect your perimeter and enable secure remote VPN access."
    },
    {
      question: "How much does a corporate networking and Wi-Fi setup cost?",
      answer: <>Pricing depends entirely on your office square footage, user density, and routing complexity. We design scalable network architectures to fit your exact budget. <Link href="/contact" className="text-primary hover:underline font-medium">Contact us today for a free site audit and estimate.</Link></>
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-warm-bg1 border-b border-primary/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/solutions" className="hover:text-primary transition-colors">Solutions</Link>
          <span>/</span>
          <span className="text-primary">Networking & Wi-Fi</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Enterprise Wi-Fi 6/6E &amp; Managed WLAN</Typography>
            <Typography variant="lead">
              Fix dead zones and unstable conference-room calls. We survey, mount, and manage high-density wireless LAN infrastructure for offices, warehouses, and multi-floor sites across Mumbai and India.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact"><Button size="lg">Request a Wi-Fi Site Survey</Button></Link>
              <Link href="/solutions/office-network-setup-india"><Button variant="secondary" size="lg">Full Office Network BOM</Button></Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Enterprise Wi-Fi deployments from Lalani Computers start with floor-plan heatmapping to account for glass partitions, concrete walls, and meeting-room density. We install ceiling-mounted PoE+ Wi-Fi 6/6E access points from Aruba, Ubiquiti UniFi, Cisco, and TP-Link Omada with isolated guest VLANs and ongoing network AMC support.
          </p>
        </div>
      </section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <FadeIn direction="left">
              <Typography variant="h2" className="mb-6">Managed Wireless Architecture</Typography>
              <Typography variant="body" className="mb-8 text-text-dark/80">
                Consumer routers drop packets as soon as 20 phones and laptops join a meeting room. We deploy controller-managed access points backed by PoE+ switching and clear VLAN separation.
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
                  <Wifi className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Wireless Coverage</Typography>
                  <Link href="/products/networking-security" className="text-primary text-sm font-semibold hover:underline">Explore APs →</Link>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                  <Cable className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Switches & Routing</Typography>
                  <Link href="/products/networking-security" className="text-primary text-sm font-semibold hover:underline">Explore Hardware →</Link>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Perimeter Defense</Typography>
                  <Typography variant="small" className="text-text-dark/70">Hardware Firewalls & VPNs.</Typography>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <FadeIn>
            <Typography variant="h2" className="mb-4">Frequently Asked Questions</Typography>
            <Typography variant="lead">Common questions about corporate networking in Mumbai.</Typography>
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
              <Typography variant="h2" className="mb-4">Need a Network Audit?</Typography>
              <Typography variant="body" className="text-text-dark/80 mb-8 max-w-xl">
                Share your floor plan and seat count, and our network engineers will map access-point placement and prepare a detailed hardware BOM.
              </Typography>
              <a 
                href={`https://wa.me/919323332850?text=${encodeURIComponent(`Hi, I am looking for an enterprise network and Wi-Fi setup. Can we discuss a quote?`)}`} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="lg" className="flex items-center gap-2 bg-[#25D366] text-white hover:bg-[#20b858] border-none shadow-xl shadow-[#25D366]/20 py-6 px-8 text-lg">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                  Get a Custom BOM & Quote
                </Button>
              </a>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <Typography variant="h2" className="text-center mb-4">Related Guides</Typography>
            <Typography variant="lead" className="text-center mb-12 max-w-2xl mx-auto">
              Read our expert advice on IT infrastructure.
            </Typography>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Enterprise Wi-Fi Setup Guide", url: "/solutions/networking-wifi/wifi-setup-guide" },
              { title: "Turnkey Office Network Setup & BOM", url: "/solutions/office-network-setup-india" },
              { title: "Network & Server AMC Support", url: "/solutions/amc-support" },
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
