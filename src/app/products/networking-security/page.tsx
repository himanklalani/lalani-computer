import React from "react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CheckCircle2, Wifi, Shield, Lock, Router, Network, Cable, ShieldAlert, ShieldCheck, ClipboardCheck, Truck, Wrench } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/products/networking-security",
  title: "Networking & Security Hardware Mumbai | Cisco & Fortinet",
  description:
    "Enterprise switches, Wi-Fi 6 access points, Fortinet/Sophos firewalls, and IP CCTV surveillance supplied and installed across Mumbai with warranty.",
});

const networkTypes = [
  {
    name: "Enterprise Networking",
    icon: <Router className="w-6 h-6" />,
    features: ["Managed & Unmanaged PoE Switches", "High-throughput Enterprise Routers", "SD-WAN solutions for branch offices", "Structured Cat6/Fiber Cabling"],
    brands: "Cisco, Juniper, Aruba, Netgear",
  },
  {
    name: "Hardware Firewalls (UTM)",
    icon: <Shield className="w-6 h-6" />,
    features: ["Next-Generation Firewalls (NGFW)", "Intrusion Prevention Systems (IPS)", "Deep Packet Inspection", "Secure VPN for remote workers"],
    brands: "Fortinet, SonicWall, Sophos, Palo Alto",
  },
  {
    name: "Corporate Wi-Fi Setup",
    icon: <Wifi className="w-6 h-6" />,
    features: ["High-density Access Points (Wi-Fi 6/6E)", "Managed roaming across office floors", "Guest network isolation", "Cloud-managed network controllers"],
    brands: "Ubiquiti UniFi, Cisco Meraki, Aruba",
  },
  {
    name: "CCTV & Surveillance",
    icon: <Lock className="w-6 h-6" />,
    features: ["High-definition IP Dome/Bullet Cameras", "Network Video Recorders (NVR) with 90-day retention", "PTZ cameras for warehouses", "Biometric & RFID access control"],
    brands: "Hikvision, CP Plus, Dahua",
  },
];

const faqs = [
  {
    question: "Do you provide installation and configuration for networking equipment?",
    answer: "Yes, our experienced network engineers handle everything from basic router setup to complex SD-WAN deployments and structured cabling across your entire office."
  },
  {
    question: "What brands do you supply for enterprise firewalls and switches?",
    answer: "We partner with top-tier brands including Cisco, Fortinet, SonicWall, Sophos, Aruba, and Juniper to build reliable and scalable network infrastructure."
  },
  {
    question: "Can you help with Wi-Fi dead zones in a large corporate office?",
    answer: "Yes. We run wireless site surveys and deploy high-density access points (like Ubiquiti UniFi or Cisco Meraki) to maintain smooth floor-to-floor roaming and eliminate dead zones."
  },
  {
    question: "Are your CCTV and surveillance systems compliant with corporate audit standards?",
    answer: "Yes, we provide network video recorders (NVRs) with up to 90-day retention policies, ensuring your surveillance setup meets strict compliance and audit requirements."
  }
];


export default function NetworkingSecurityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.answer,
          },
        })),
      },
      {
        "@type": "OfferCatalog",
        "name": "Networking & Security Hardware Mumbai",
        "itemListElement": networkTypes.map((n) => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": n.name,
            "description": `Corporate supply in Mumbai and India. Brands supplied: ${n.brands}.`,
            "provider": { "@id": "https://www.lalanicomputers.com/#localbusiness" },
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.lalanicomputers.com/products" },
          { "@type": "ListItem", "position": 3, "name": "Networking & Security", "item": "https://www.lalanicomputers.com/products/networking-security" },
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
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-primary">Networking & Security</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Enterprise Networking & Corporate Security Solutions</Typography>
            <Typography variant="lead">
              A fast business needs a reliable network. We supply, configure, and install everything from core data center switches and perimeter firewalls to office-wide Wi-Fi and HD surveillance systems.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={buttonClasses({ size: "lg" })}>Request a Network Audit</Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section variant="white" className="border-t border-primary/10">
        <FadeIn>
          <Typography variant="h2" className="text-center mb-4">Our Networking Portfolio</Typography>
          <Typography variant="lead" className="text-center mb-12 max-w-2xl mx-auto">
            Build a resilient IT backbone with top-tier global brands, delivered and installed by our experienced network engineers.
          </Typography>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {networkTypes.map((type, i) => (
            <FadeIn key={i} delay={i * 0.1} direction="up">
              <div className="bg-warm-bg1 rounded-2xl p-8 border border-primary/10 h-full flex flex-col hover:shadow-lg transition-shadow duration-300 group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/20 transition-transform">
                    {type.icon}
                  </div>
                  <Typography variant="h3">{type.name}</Typography>
                </div>
                <div className="bg-white rounded-xl p-5 border border-primary/5 mb-5 flex-grow">
                  <ul className="space-y-2">
                    {type.features.map((feature, j) => (
                      <li key={j} className="flex items-start text-sm">
                        <CheckCircle2 className="w-4 h-4 text-success mr-2 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm font-medium text-primary">Top Brands: <span className="text-text-dark/80 font-normal">{type.brands}</span></p>
                <div className="mt-4 pt-4 border-t border-primary/10">
                  <a 
                    href={`https://wa.me/919323332850?text=${encodeURIComponent(`hey i was looking for ${type.name.toLowerCase()}`)}`} 
                    target="_blank" 
                    rel="noopener noreferrer" className={buttonClasses({ variant: "whatsapp", size: "sm", className: "w-full flex items-center justify-center gap-2 transition-colors" })}>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                      Enquire Now
                    </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section variant="dark">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Typography variant="h2" className="text-white text-center mb-8">Why Trust Lalani with Your Network?</Typography>
            <Typography variant="lead" className="text-center text-beige/70 mb-12">
              Networking isn&apos;t just plugging in cables. We ensure bottleneck-free data flow and impenetrable perimeter security.
            </Typography>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <FadeIn delay={0.1}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <Network className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Network Design & Surveys</Typography>
                  <Typography variant="small" className="text-beige/75">End-to-end network design and comprehensive site surveys before deployment.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <Cable className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Structured Cabling</Typography>
                  <Typography variant="small" className="text-beige/75">Professional structured cabling and meticulous rack dressing for clean server rooms.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Security Patching</Typography>
                  <Typography variant="small" className="text-beige/75">Proactive firmware updates and critical security patch management.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.25}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Authorized Warranties</Typography>
                  <Typography variant="small" className="text-beige/75">Direct authorized dealer warranties on all networking and security hardware.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <ClipboardCheck className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Audit Compliance</Typography>
                  <Typography variant="small" className="text-beige/75">CCTV and network audit compliance standards met for BFSI and Healthcare sectors.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.35}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Local Stock Availability</Typography>
                  <Typography variant="small" className="text-beige/75">Extensive local inventory available for rapid network expansion or replacements.</Typography>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* Network Infrastructure Lifecycle: Switch Repair & Surplus Buyback */}
      <Section variant="light" className="border-t border-primary/10 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Typography variant="h2" className="text-2xl sm:text-3xl font-extrabold text-text-dark">
              Switch & Firewall Repair or Surplus Buyback
            </Typography>
            <Typography variant="lead" className="text-sm sm:text-base text-text-dark/70 mt-2">
              Keep your campus and office network connected with component-level switch repairs, or liquidate decommissioned Cisco and Aruba hardware.
            </Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Enterprise Switch Repair */}
            <div className="bg-white p-8 rounded-2xl border border-primary/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold text-text-dark mb-2">
                  Enterprise Switch & Wi-Fi Repair
                </h3>
                <p className="text-sm text-text-dark/80 leading-relaxed mb-6">
                  Blown internal PoE power modules, burnt SFP+ uplink ports, and corrupted ROMMON bootloaders on Cisco Catalyst, Aruba CX, and Fortinet switches. Doorstep pickup across Mumbai with a <strong>30-day warranty</strong>.
                </p>
              </div>
              <div>
                <Link href="/repair/networking-infrastructure" className={buttonClasses({ variant: "secondary", className: "w-full sm:w-auto hover:bg-primary hover:text-white transition-colors" })}>
                    Book Switch Repair
                  </Link>
              </div>
            </div>

            {/* Card 2: Network & Security AMC */}
            <div className="bg-white p-8 rounded-2xl border border-primary/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold text-text-dark mb-2">
                  Office Network &amp; Firewall AMC
                </h3>
                <p className="text-sm text-text-dark/80 leading-relaxed mb-6">
                  Keep managed switches, Wi-Fi 6 controllers, Fortinet/Sophos firewalls, and IP CCTV systems monitored and maintained under one Mumbai corporate AMC.
                </p>
              </div>
              <div>
                <Link href="/solutions/amc-support" className={buttonClasses({ className: "w-full sm:w-auto bg-primary text-white hover:bg-primary-dark" })}>
                    Explore Network AMC
                  </Link>
              </div>
            </div>
          </div>
          <p className="text-xs text-text-dark/65 text-center mt-6">
            Planning structured cabling or CCTV? See <Link href="/solutions/office-network-setup-india" className="text-primary font-medium hover:underline">Office Network Setup India</Link>, <Link href="/solutions/networking-wifi" className="text-primary font-medium hover:underline">Enterprise Wi-Fi &amp; WLAN</Link>, <Link href="/solutions/surveillance-security/cctv-buying-guide" className="text-primary font-medium hover:underline">CCTV &amp; Biometric Guide</Link>, or <Link href="/buyback/networking-switches-infrastructure" className="text-primary font-medium hover:underline">surplus switch buyback</Link>.
          </p>
        </div>
      </Section>

      <Section variant="white" className="border-t border-primary/10">
        <FadeIn>
          <Typography variant="h2" className="text-center mb-8">Frequently Asked Questions</Typography>
          <FAQAccordion items={faqs} />
        </FadeIn>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <Typography variant="h2" className="mb-4">Setting up a New Office?</Typography>
            <Typography variant="lead" className="mb-8">
              Let us handle the structured cabling, server rack installation, and Wi-Fi deployment from day one.
            </Typography>
            <Link href="/solutions" className={buttonClasses({ size: "lg" })}>Explore Turnkey Solutions</Link>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
