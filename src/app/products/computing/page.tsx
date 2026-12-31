import React from "react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { CheckCircle2, Laptop, Monitor, Cpu, Briefcase, User, Building, Package, ShieldCheck, Truck, RefreshCw, CreditCard, Wrench } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/products/computing",
  title: "Corporate Laptop Dealer India | Bulk Laptops Mumbai",
  description:
    "Bulk corporate laptops & desktops from Dell, HP, Lenovo & Apple in Mumbai and across India. GST invoicing, OS pre-imaging, ready stock & AMC support.",
});

const computingTypes = [
  {
    name: "Corporate Laptops",
    icon: <Laptop className="w-6 h-6" />,
    features: ["Business-grade durability and battery life", "Enterprise security (TPM, vPro)", "Lightweight ultrabooks for executives", "Bulk fleet deployments"],
    brands: "Lenovo ThinkPad, HP EliteBook, Dell Latitude, Apple MacBook",
  },
  {
    name: "Business Desktops",
    icon: <Monitor className="w-6 h-6" />,
    features: ["Cost-effective computing for BPO/KPO", "Space-saving Micro/SFF form factors", "Easy maintenance and upgrades", "Pre-installed genuine Windows Pro"],
    brands: "Dell OptiPlex, HP ProDesk, Lenovo ThinkCentre",
  },
  {
    name: "High-Performance Workstations",
    icon: <Cpu className="w-6 h-6" />,
    features: ["Dedicated ISV-certified GPUs (NVIDIA RTX)", "Xeon processors for CAD/CAM and rendering", "Massive ECC RAM capacity", "Advanced thermal cooling"],
    brands: "HP Z-Series, Dell Precision, Lenovo ThinkStation",
  },
  {
    name: "Thin Clients",
    icon: <Briefcase className="w-6 h-6" />,
    features: ["Zero-client computing for secure environments", "Centralized VDI management", "Extremely low power consumption", "No local data storage (high security)"],
    brands: "HP t-series, Dell Wyse",
  },
  {
    name: "Personal & Creator Laptops",
    icon: <Laptop className="w-6 h-6" />,
    features: ["High-end GPUs for gaming and content creation", "Vibrant color-accurate displays", "Premium aluminum build quality", "Available for individual purchase"],
    brands: "Lenovo Legion, Dell XPS, HP Omen",
  },
];


const roleSizingRows = [
  { role: "Sales, Admin & Operations", series: "Dell Latitude / HP ProBook / Lenovo V or ThinkBook", profile: "Core i5 or Ryzen 5, 16GB RAM, 512GB NVMe SSD", dispatch: "Ready-stock Mumbai dispatch" },
  { role: "Finance, Legal & Analytics", series: "Lenovo ThinkPad E/L / HP EliteBook / Dell Latitude", profile: "Core i5/i7, 16GB to 32GB RAM, numeric keypad option", dispatch: "Bulk PO & GST invoice" },
  { role: "Software Dev & Product", series: "ThinkPad T/P / MacBook Pro / Dell Latitude 7000", profile: "Core i7 / Ryzen 7 / Apple M-series, 16GB to 32GB+ RAM", dispatch: "OS pre-imaging available" },
  { role: "CAD, 3D Rendering & AI", series: "Dell Precision / HP ZBook / Lenovo ThinkStation", profile: "ISV-certified RTX GPU, 32GB to 128GB RAM, dual NVMe", dispatch: "Custom BTO or tower build" },
];

const fleetCapabilities = [
  {
    title: "Dell Latitude, Lenovo ThinkPad & HP EliteBook",
    desc: "Standardized commercial laptop lineups with TPM 2.0, vPro options, and matching docks for easy spares management.",
  },
  {
    title: "GST Invoicing & PO Procurement",
    desc: "Compliant B2B GST tax invoices, purchase-order billing, and vendor onboarding support for finance teams.",
  },
  {
    title: "Custom OS Pre-Imaging & Asset Tagging",
    desc: "Systems can be pre-loaded with your corporate Windows Pro image, essential apps, and serial-number asset sheets.",
  },
  {
    title: "24-Hour Mumbai Dispatch",
    desc: "Ready inventory from our Fort, Mumbai hub for urgent new-hire laptops, replacements, or staged floor rollouts.",
  },
];

export default function ComputingPage() {
  const catalogSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "name": "Corporate Laptops, Business Desktops & Workstations",
    "url": "https://www.lalanicomputers.com/products/computing",
    "provider": {
      "@id": "https://www.lalanicomputers.com/#localbusiness"
    },
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Corporate Laptops (Dell Latitude, Lenovo ThinkPad, HP EliteBook, Apple MacBook)",
          "serviceType": "Business Laptops",
          "provider": { "@id": "https://www.lalanicomputers.com/#localbusiness" }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Business Desktops (Dell OptiPlex, HP ProDesk, Lenovo ThinkCentre)",
          "serviceType": "Business Desktops",
          "provider": { "@id": "https://www.lalanicomputers.com/#localbusiness" }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "ISV-Certified Workstations (HP Z-Series, Dell Precision, Lenovo ThinkStation)",
          "serviceType": "Workstations",
          "provider": { "@id": "https://www.lalanicomputers.com/#localbusiness" }
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Thin Clients (HP t-series, Dell Wyse)",
          "serviceType": "Thin Clients",
          "provider": { "@id": "https://www.lalanicomputers.com/#localbusiness" }
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.lalanicomputers.com/products" },
      { "@type": "ListItem", "position": 3, "name": "Computing", "item": "https://www.lalanicomputers.com/products/computing" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do we standardize laptop specifications for our employees?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We help procurement teams define strict hardware tiers (e.g., i5 for admin, i7/32GB for developers) and supply uniform models across your company to dramatically simplify IT support."
        }
      },
      {
        "@type": "Question",
        "name": "What is the warranty policy for bulk corporate laptop purchases?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Every laptop we supply comes with a comprehensive OEM commercial warranty. We also provide direct technical support to ensure minimal downtime for your employees."
        }
      },
      {
        "@type": "Question",
        "name": "What is the cost of buying corporate laptops in bulk?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Volume pricing depends entirely on processor specifications, RAM, and total quantity. As authorized OEM partners, we offer deep discounts over retail pricing."
        }
      },
      {
        "@type": "Question",
        "name": "Where can a small business buy laptops in bulk with GST invoicing in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Lalani Computers supplies single units and bulk corporate laptop batches from Fort, Mumbai with compliant 18% GST tax invoices, HSN 8471 billing, and PO procurement support for startups, SMEs, and enterprise teams across India."
        }
      },
      {
        "@type": "Question",
        "name": "Which business laptop brands offer strong corporate service networks in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Dell (ProSupport), Lenovo (ThinkPad Premier Support), and HP (Care Pack) offer wide commercial on-site service networks across Indian metros and Tier-2 cities, while Apple provides AppleCare coverage for MacBook fleets."
        }
      },
      {
        "@type": "Question",
        "name": "How fast can you dispatch 20 to 50 laptops versus custom BTO configurations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Standard stocked commercial configurations from Dell, HP, and Lenovo can typically dispatch from Fort, Mumbai within 24 to 48 hours for urgent 20 to 50 unit rollouts. Custom build-to-order (BTO) specs such as high-memory workstations or factory pre-configured models follow OEM lead times, which we confirm in your GST quotation."
        }
      },
      {
        "@type": "Question",
        "name": "Can I buy a single laptop for personal or home-office use?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! While we specialize in enterprise deployments, individual professionals can purchase single units directly from us at competitive supplier pricing."
        }
      }
    ]
  };

  const faqItems = [
    {
      question: "How do we standardize laptop specifications for our employees?",
      answer: "We help procurement teams define strict hardware tiers (e.g., i5 for admin, i7/32GB for developers) and supply uniform models across your company to dramatically simplify IT support."
    },
    {
      question: "What is the warranty policy for bulk corporate laptop purchases?",
      answer: "Every laptop we supply comes with a comprehensive OEM commercial warranty. We also provide direct technical support to ensure minimal downtime for your employees."
    },
    {
      question: "What is the cost of buying corporate laptops in bulk?",
      answer: <>Volume pricing depends entirely on processor specifications, RAM, and total quantity. As authorized OEM partners, we offer deep discounts over retail pricing. <Link href="/contact" className="text-primary hover:underline font-medium">Request a custom bulk quotation.</Link></>
    },
    {
      question: "Where can a small business buy laptops in bulk with GST invoicing in India?",
      answer: "Lalani Computers supplies single units and bulk corporate laptop batches from Fort, Mumbai with compliant 18% GST tax invoices, HSN 8471 billing, and PO procurement support for startups, SMEs, and enterprise teams across India."
    },
    {
      question: "Which business laptop brands offer strong corporate service networks in India?",
      answer: "Dell (ProSupport), Lenovo (ThinkPad Premier Support), and HP (Care Pack) offer wide commercial on-site service networks across Indian metros and Tier-2 cities, while Apple provides AppleCare coverage for MacBook fleets."
    },
    {
      question: "How fast can you dispatch 20 to 50 laptops versus custom BTO configurations?",
      answer: "Standard stocked commercial configurations from Dell, HP, and Lenovo can typically dispatch from Fort, Mumbai within 24 to 48 hours for urgent 20 to 50 unit rollouts. Custom build-to-order (BTO) specs such as high-memory workstations or factory pre-configured models follow OEM lead times, which we confirm in your GST quotation."
    },
    {
      question: "Can I buy a single laptop for personal or home-office use?",
      answer: "Yes! While we specialize in enterprise deployments, individual professionals can purchase single units directly from us at competitive supplier pricing."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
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
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-primary">Computing</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Corporate & Professional Computing Solutions</Typography>
            <Typography variant="lead">
              Source business laptops, desktops, and workstations built for daily office reliability. Whether you need a single system or a staged corporate rollout, Lalani Computers supplies Dell, HP, Lenovo, and Apple hardware from Fort, Mumbai with GST invoicing across India.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className={buttonClasses({ size: "lg" })}>Request Bulk Pricing</Link>
              <Link href="/contact" className={buttonClasses({ variant: "secondary", size: "lg", className: "bg-white hover:bg-primary/5" })}>Buy for Individual</Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* B2C Price Intent Hook - Under 50k */}
      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-5xl mx-auto bg-warm-bg1 p-8 rounded-3xl border border-primary/10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
          <FadeIn direction="left" className="flex-1">
            <Typography variant="h2" className="mb-4">Best Business Laptops Under ₹50,000</Typography>
            <Typography variant="body" className="text-text-dark/80 mb-6">
              Looking for individual purchases? Browse our curated list of budget-friendly, high-performance laptops perfect for students and home offices.
            </Typography>
            <Link href="/products/computing/best-laptops-under-50000" className={buttonClasses({ size: "lg" })}>View Top Laptops Under 50k</Link>
          </FadeIn>
          <FadeIn direction="right" className="flex-1 w-full grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-primary/10 text-center shadow-sm">
              <Laptop className="w-8 h-8 text-primary mx-auto mb-3" />
              <Typography variant="small" className="font-bold text-text-dark">HP Series</Typography>
              <Typography variant="small" className="text-primary font-bold">From ₹42,000</Typography>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-primary/10 text-center shadow-sm">
              <Laptop className="w-8 h-8 text-primary mx-auto mb-3" />
              <Typography variant="small" className="font-bold text-text-dark">Dell Series</Typography>
              <Typography variant="small" className="text-primary font-bold">From ₹45,500</Typography>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section variant="white" className="border-t border-primary/10">
        <FadeIn>
          <Typography variant="h2" className="text-center mb-4">Our Computing Portfolio</Typography>
          <Typography variant="lead" className="text-center mb-12 max-w-2xl mx-auto">
            We partner with the world's leading OEMs to provide hardware tailored to every role in your organization.
          </Typography>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {computingTypes.map((type, i) => (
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

      {/* Corporate Fleet Procurement Capabilities */}
      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <Typography variant="h2" className="mb-4">Bulk GST Billing &amp; Role-Based Laptop Sizing</Typography>
              <Typography variant="body" className="text-text-dark/85 leading-relaxed mb-4">
                Companies ordering corporate laptops from Lalani Computers receive compliant 18% GST tax invoices billed under HSN 8471, itemized serial sheets for asset registers, and optional Windows Pro pre-imaging before dispatch. Dell ProSupport, Lenovo Premier Support, HP Care Pack, and AppleCare coverage are matched to each role before purchase orders are raised.
              </Typography>
            </div>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm mb-12">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-primary text-white text-sm">
                    <th className="py-4 px-5 font-semibold">Team Role</th>
                    <th className="py-4 px-5 font-semibold">Typical Commercial Series</th>
                    <th className="py-4 px-5 font-semibold">Recommended Spec Profile</th>
                    <th className="py-4 px-5 font-semibold">Fulfillment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-sm text-text-dark/85">
                  {roleSizingRows.map((row) => (
                    <tr key={row.role} className="hover:bg-warm-bg1/60 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary whitespace-nowrap">{row.role}</td>
                      <td className="py-4 px-5">{row.series}</td>
                      <td className="py-4 px-5">{row.profile}</td>
                      <td className="py-4 px-5 font-medium whitespace-nowrap">{row.dispatch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fleetCapabilities.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 border border-primary/10 shadow-sm h-full flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <Typography variant="h3" className="text-lg mb-1">{item.title}</Typography>
                    <Typography variant="small" className="text-text-dark/75 leading-relaxed">{item.desc}</Typography>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href="/contact" className="text-primary hover:underline">
              Share your model list or headcount for a GST bulk quote
            </Link>
            <Link href="/products/computing/business-laptop-warranty-comparison-india" className="text-primary hover:underline">
              Compare OEM Commercial Warranties &amp; GST ITC
            </Link>
          </div>
        </div>
      </Section>

      <Section variant="dark">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Typography variant="h2" className="text-white text-center mb-4">Why Buy IT Hardware from Lalani?</Typography>
            <Typography variant="lead" className="text-center text-beige/70 mb-12">
              E-commerce platforms cannot match our dedicated support, corporate billing, and rapid local fulfillment, whether you need 1 machine or 100.
            </Typography>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <FadeIn delay={0.1}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Same-Day Mumbai Dispatch</Typography>
                  <Typography variant="small" className="text-beige/75">Massive local stock: single unit delivered today or 50 machines this week. No 3-5 day e-commerce waits.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Corporate Fleet Management</Typography>
                  <Typography variant="small" className="text-beige/75">Custom OS imaging, asset tagging, and inventory management, with your entire rollout handled end-to-end.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Individual Power-Users</Typography>
                  <Typography variant="small" className="text-beige/75">Direct supplier pricing with no middlemen. Buy one high-spec laptop at the same rate corporates pay.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.25}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">100% Genuine OEM Parts</Typography>
                  <Typography variant="small" className="text-beige/75">Authorized HP, Dell, Lenovo & Apple partner. Full manufacturer warranty with zero grey-market risk.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Buyback & E-Waste Disposal</Typography>
                  <Typography variant="small" className="text-beige/75">Upgrade your fleet without landfill guilt. We handle secure data wiping and eco-friendly disposal of old hardware.</Typography>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.35}>
              <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors h-full">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary-light flex-shrink-0">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <Typography variant="h3" className="text-white text-lg mb-1">Flexible Corporate Billing</Typography>
                  <Typography variant="small" className="text-beige/75">GST invoicing, corporate credit lines, and PO-based procurement to satisfy your finance department.</Typography>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* Hardware Lifecycle Support: Doorstep Repair & Fleet Buyback */}
      <Section variant="light" className="border-t border-primary/10 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Typography variant="h2" className="text-2xl sm:text-3xl font-extrabold text-text-dark">
              Maintain or Liquidate Your Laptops & Desktops
            </Typography>
            <Typography variant="lead" className="text-sm sm:text-base text-text-dark/70 mt-2">
              Beyond supplying new machines, Lalani Computers supports your existing fleet with doorstep hardware servicing and corporate liquidation across Mumbai.
            </Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Doorstep Repair & Maintenance */}
            <div className="bg-white p-8 rounded-2xl border border-primary/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold text-text-dark mb-2">
                  Laptop & Desktop Repairs
                </h3>
                <p className="text-sm text-text-dark/80 leading-relaxed mb-6">
                  Cracked screens, swollen batteries, broken hinges, slow HDD to SSD speed upgrades, and motherboard diagnostics. Scheduled doorstep pickup across Mumbai MMR with a <strong>30-day comprehensive warranty</strong>.
                </p>
              </div>
              <div>
                <Link href="/repair/laptop-desktop-repairs" className={buttonClasses({ variant: "secondary", className: "w-full sm:w-auto hover:bg-primary hover:text-white transition-colors" })}>
                    Book Doorstep Repair
                  </Link>
              </div>
            </div>

            {/* Card 2: Corporate IT AMC */}
            <div className="bg-white p-8 rounded-2xl border border-primary/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold text-text-dark mb-2">
                  Annual Maintenance Contracts (AMC)
                </h3>
                <p className="text-sm text-text-dark/80 leading-relaxed mb-6">
                  Keep corporate laptops, desktops, servers, and office LAN running reliably with scheduled preventative maintenance and on-site Mumbai support under one contract.
                </p>
              </div>
              <div>
                <Link href="/solutions/amc-support" className={buttonClasses({ className: "w-full sm:w-auto bg-primary text-white hover:bg-primary-dark" })}>
                    Explore Corporate AMC
                  </Link>
              </div>
            </div>
          </div>
          <p className="text-xs text-text-dark/65 text-center mt-6">
            Need custom GPU towers instead of branded laptops? Explore <Link href="/solutions/custom-pc-builds" className="text-primary font-medium hover:underline">Custom PC &amp; Workstation Builds in Mumbai</Link>. Running Dell Latitude or Precision fleets? See <Link href="/repair/dell-laptop-repair-mumbai" className="text-primary font-medium hover:underline">Dell laptop repair in Mumbai</Link>. Retiring older fleets? See <Link href="/buyback/corporate-it-fleets" className="text-primary font-medium hover:underline">corporate laptop buyback</Link>.
          </p>
        </div>
      </Section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <FadeIn>
            <Typography variant="h2" className="mb-4">Frequently Asked Questions</Typography>
            <Typography variant="lead">Common questions from individuals and corporate buyers in Mumbai.</Typography>
          </FadeIn>
        </div>
        <FadeIn delay={0.2} direction="up">
          <FAQAccordion items={faqItems} />
        </FadeIn>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <Typography variant="h2" className="text-center mb-4">Latest Buying Guides</Typography>
            <Typography variant="lead" className="text-center mb-12 max-w-2xl mx-auto">
              Not sure which machines fit your budget? Check out our latest recommendations for 2027.
            </Typography>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: "Best Laptops Under ₹50,000", url: "/products/computing/best-laptops-under-50000" },
              { title: "Best Laptops Under ₹60,000", url: "/products/computing/best-laptops-under-60000" },
              { title: "Best Laptops Under ₹75,000", url: "/products/computing/best-laptops-under-75000" },
              { title: "Top 10 Laptop Buying Guide", url: "/products/computing/laptop-buying-guide" },
              { title: "Leasing vs. Buying Laptops", url: "/products/computing/leasing-vs-buying-corporate-laptops" },
              { title: "OEM Laptop Warranty & GST Guide", url: "/products/computing/business-laptop-warranty-comparison-india" },
              { title: "Commercial vs Consumer Laptops", url: "/products/computing/commercial-vs-consumer-laptops" },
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

      <Section variant="white" className="border-t border-primary/10">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <Typography variant="h2" className="mb-4">Need to Outfit an Entire Floor?</Typography>
            <Typography variant="lead" className="mb-8">
              We specialize in bulk deployments. Get dedicated account management and aggressive corporate pricing.
            </Typography>
            <Link href="/contact" className={buttonClasses({ size: "lg" })}>Contact Sales</Link>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
