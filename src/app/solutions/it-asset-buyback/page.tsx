import React from "react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { Recycle, Banknote, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/it-asset-buyback",
  title: "Corporate IT Asset Buyback & ITAD Mumbai | Lalani Computers",
  description:
    "Corporate IT Asset Disposition (ITAD) in Mumbai. Bulk buyback for retiring enterprise servers, office laptops, and switches with NIST 800-88 data wiping.",
});

export default function ITAssetBuybackPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": "Corporate IT Asset Buyback & ITAD Mumbai",
        "description": "Bulk decommissioning, NIST 800-88 compliant data wiping, and corporate buyback for retiring laptops, desktops, servers, and switches in Mumbai.",
        "provider": {
          "@id": "https://www.lalanicomputers.com/#localbusiness"
        },
        "areaServed": ["Mumbai", "Navi Mumbai", "Thane", "India"]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Do you buy retiring servers and laptop fleets from corporates?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We provide corporate IT Asset Disposition (ITAD) and buyback for retiring enterprise servers, storage arrays, network switches, and office laptop fleets in Mumbai."
            }
          },
          {
            "@type": "Question",
            "name": "Do you sell used server parts wholesale to brokers or resellers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Lalani Computers supplies new OEM enterprise hardware, workstations, networking, and colocation. Our buyback desk serves corporates retiring end-of-life hardware, not used-parts wholesale."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
          { "@type": "ListItem", "position": 2, "name": "Solutions", "item": "https://www.lalanicomputers.com/solutions" },
          { "@type": "ListItem", "position": 3, "name": "IT Asset Buyback", "item": "https://www.lalanicomputers.com/solutions/it-asset-buyback" }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="bg-warm-bg1 border-b border-primary/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/solutions" className="hover:text-primary transition-colors">Solutions</Link>
          <span>/</span>
          <span className="text-primary">Corporate IT Asset Buyback</span>
        </div>
      </div>

      <Section variant="dark" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="text-white mb-6">Corporate IT Asset Buyback &amp; ITAD in Mumbai</Typography>
            <Typography variant="lead" className="text-beige/70 mb-8">
              We purchase retiring corporate laptop fleets, desktops, rack servers, and network switches directly from organizations upgrading their infrastructure, with NIST 800-88 compliant data wiping and GST documentation.
            </Typography>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <Link href="/buyback#manifest-dropzone" className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}>Upload Asset Manifest</Link>
              <a href="https://wa.me/919323332850?text=Hi,%20we%20have%20corporate%20IT%20hardware%20(servers/laptops)%20for%20buyback.%20Can%20we%20discuss%20a%20quote?" target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "secondary", size: "lg", className: "w-full sm:w-auto bg-transparent border-white/20 text-white hover:bg-white/10" })}>Corporate Inquiry</a>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <Typography variant="h2" className="text-center mb-12">What Our Corporate Buyback Desk Handles</Typography>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1} direction="up">
              <div className="bg-white p-8 rounded-2xl border border-primary/10 h-full">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <Banknote className="w-7 h-7" />
                </div>
                <Typography variant="h3" className="mb-4">Fair Market Valuation</Typography>
                <p className="text-text-dark/80">Recover residual value from retiring servers, workstations, and office laptops in bulk during planned IT refreshes.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2} direction="up">
              <div className="bg-white p-8 rounded-2xl border border-primary/10 h-full">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <ShieldAlert className="w-7 h-7" />
                </div>
                <Typography variant="h3" className="mb-4">Secure Data Wiping</Typography>
                <p className="text-text-dark/80">Storage drives from retired corporate machines undergo documented sanitization so sensitive company data stays protected.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3} direction="up">
              <div className="bg-white p-8 rounded-2xl border border-primary/10 h-full">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <Recycle className="w-7 h-7" />
                </div>
                <Typography variant="h3" className="mb-4">Responsible E-Waste Disposal</Typography>
                <p className="text-text-dark/80">End-of-life equipment that cannot be reused is dismantled and processed responsibly to reduce landfill waste.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h2" className="mb-4">Replacing Retired Hardware?</Typography>
            <Typography variant="body" className="text-text-dark/80 mb-8 max-w-2xl mx-auto">
              Our primary business is new OEM hardware supply, installation, doorstep repairs, and corporate AMC. We do not operate as a used-parts wholesaler or broker.
            </Typography>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/products/computing" className={buttonClasses({ size: "lg" })}>Explore Corporate Laptops</Link>
              <Link href="/products/servers" className={buttonClasses({ variant: "secondary", size: "lg" })}>Explore New Servers &amp; Storage</Link>
              <Link href="/repair" className={buttonClasses({ variant: "secondary", size: "lg" })}>Book Hardware Repair</Link>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
