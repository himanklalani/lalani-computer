import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, MapPin, Phone, Clock, CheckCircle2, Wrench, ShieldCheck, Laptop, Server } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/locations/fort-south-mumbai",
  title: "IT Hardware, Repair & AMC in Fort, South Mumbai",
  description:
    "Lalani Computers HQ in Kala Ghoda, Fort, Mumbai 400001. Corporate laptop dispatch, doorstep repairs, AMC & networking across South Mumbai.",
});

const nearbyZones = [
  "Kala Ghoda & Janmabhoomi Marg",
  "Hutatma Chowk & Flora Fountain",
  "Ballard Estate & Horniman Circle",
  "CSMT & Crawford Market Corridor",
  "Nariman Point & Cuffe Parade",
  "Churchgate, Marine Lines & Colaba",
];

const localServices = [
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "Doorstep Laptop & Desktop Repair",
    desc: "Scheduled pickup and on-site office triage for screens, batteries, broken hinges, SSD/RAM upgrades, OS formatting, and motherboard diagnostics.",
    href: "/repair",
    cta: "Book Repair",
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Computer & Network LAN AMC",
    desc: "Priority 2 to 4 business hour on-site target from our Fort office for law firms, banks, brokers, and corporate offices in South Mumbai.",
    href: "/solutions/amc-support",
    cta: "Plan AMC Scope",
  },
  {
    icon: <Laptop className="w-6 h-6" />,
    title: "Corporate Laptops & Desktops",
    desc: "Single executive units or bulk GST-invoiced fleets across Dell Latitude, Lenovo ThinkPad, HP EliteBook, and Apple MacBook.",
    href: "/products/computing",
    cta: "View Computing",
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "Servers, Networking & Colocation",
    desc: "On-premise Dell/HPE servers, SAN/NAS storage, Cat6 cabling, Wi-Fi 6, hardware firewalls, and server colocation deployments.",
    href: "/solutions/office-network-setup-india",
    cta: "Network & Server Setup",
  },
];

const faqs = [
  {
    question: "Where is Lalani Computers located?",
    answer:
      "Our only office is located at 59, Janmabhoomi Marg, Janmabhoomi Bhavan, Kala Ghoda, Fort, Mumbai, Maharashtra 400001. We dispatch engineers and deliveries across Mumbai, Thane, Navi Mumbai, and corporate clients across India from this headquarters.",
  },
  {
    question: "How fast can an engineer reach offices in Fort, Nariman Point, or Churchgate?",
    answer:
      "For active corporate AMC clients in Fort, Kala Ghoda, Ballard Estate, Hutatma Chowk, and Nariman Point, our typical on-site response target is 2 to 4 business hours during working days (Monday to Saturday, 10:00 AM to 7:00 PM).",
  },
  {
    question: "Do I have to walk in for laptop repairs in South Mumbai?",
    answer:
      "No. While our headquarters is right inside Fort, repairs run via scheduled doorstep pickup or on-site corporate visits so you do not lose time in traffic or wait at a counter.",
  },
];

export default function FortSouthMumbaiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "IT Hardware, Laptop Repair & Corporate AMC in Fort, South Mumbai",
        provider: {
          "@id": "https://www.lalanicomputers.com/#localbusiness",
        },
        areaServed: [
          "Fort",
          "Kala Ghoda",
          "Hutatma Chowk",
          "Ballard Estate",
          "Nariman Point",
          "Churchgate",
          "CSMT",
          "Colaba",
          "South Mumbai",
        ],
        url: "https://www.lalanicomputers.com/locations/fort-south-mumbai",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
          { "@type": "ListItem", "position": 2, "name": "Service Areas", "item": "https://www.lalanicomputers.com/locations" },
          { "@type": "ListItem", "position": 3, "name": "Fort & South Mumbai IT Services", "item": "https://www.lalanicomputers.com/locations/fort-south-mumbai" },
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
          <span className="text-primary">Fort &amp; South Mumbai IT Services</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">
              IT Hardware, Repair &amp; AMC in Fort, South Mumbai
            </Typography>
            <Typography variant="lead">
              Lalani Computers operates our headquarters and only office at Kala Ghoda, Fort, Mumbai 400001. For over 30 years we have supplied corporate hardware, structured networking, doorstep repairs, and AMC across South Mumbai offices.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={buttonClasses({ size: "lg" })}>Request a Quote</Link>
              <a href="tel:+919323332850" className={buttonClasses({ variant: "secondary", size: "lg" })}>Call +91 93233 32850</a>
            </div>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Because our dispatch desk sits on Janmabhoomi Marg in Kala Ghoda, corporate offices in Fort, Ballard Estate, Hutatma Chowk, Churchgate, CSMT, and Nariman Point get fast engineer dispatch, same-day hardware delivery on stocked items, and scheduled laptop pickup without courier delays across the city.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-warm-bg1/50 rounded-3xl p-8 border border-primary/10 space-y-5">
            <Typography variant="h2" className="text-2xl text-primary">Headquarters Details</Typography>
            <div className="flex items-start gap-3 text-sm text-text-dark/85">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-dark">Lalani Computers (Only Office)</p>
                <p>59, Janmabhoomi Marg, Janmabhoomi Bhavan, Kala Ghoda, Fort, Mumbai, Maharashtra 400001</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-text-dark/85">
              <Phone className="w-5 h-5 text-primary flex-shrink-0" />
              <a href="tel:+919323332850" className="hover:text-primary font-semibold">+91 93233 32850</a>
            </div>
            <div className="flex items-start gap-3 text-sm text-text-dark/85">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p>Monday to Saturday, 10:00 AM to 7:00 PM IST (Sunday Closed)</p>
            </div>
            <div className="pt-4 border-t border-primary/10">
              <p className="text-xs font-semibold text-primary mb-3">Immediate South Mumbai Coverage</p>
              <ul className="space-y-2 text-sm text-text-dark/85">
                {nearbyZones.map((zone) => (
                  <li key={zone} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                    <span>{zone}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {localServices.map((svc) => (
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

      <Section variant="white" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <Typography variant="h2" className="text-2xl mb-3">Serving Greater Mumbai &amp; Corporate India from Fort</Typography>
          <Typography variant="body" className="text-text-dark/75 mb-6 max-w-2xl mx-auto">
            In addition to South Mumbai, we coordinate scheduled pickups, hardware deliveries, and engineering visits across BKC, Lower Parel, Andheri, Powai, Navi Mumbai, Thane, and enterprise branches nationwide.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/locations" className={buttonClasses({ variant: "secondary" })}>All Service Areas</Link>
            <Link href="/locations/bkc-lower-parel" className={buttonClasses({ variant: "secondary" })}>BKC &amp; Lower Parel</Link>
            <Link href="/locations/andheri-powai" className={buttonClasses({ variant: "secondary" })}>Andheri &amp; Powai</Link>
            <Link href="/locations/thane-navi-mumbai" className={buttonClasses({ variant: "secondary" })}>Thane &amp; Navi Mumbai</Link>
            <Link href="/repair/dell-laptop-repair-mumbai" className={buttonClasses({ variant: "secondary" })}>Dell Repair Mumbai</Link>
            <Link href="/solutions/custom-pc-builds/trading-desk-pcs" className={buttonClasses({ variant: "secondary" })}>Trading Desk PCs</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

