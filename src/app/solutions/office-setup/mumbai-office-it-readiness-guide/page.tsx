import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { ChevronRight, CheckCircle2, ShieldAlert, Building2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/office-setup/mumbai-office-it-readiness-guide",
  title: "Mumbai Office Tower IT Readiness Guide | Cabling & ISP",
  description:
    "Pre-move IT checklist for Fort, BKC, Lower Parel & Thane towers: ceiling cabling, night permits, pure copper vs CCA & Fluke sign-off.",
  type: "article",
});

const towerChecklist = [
  {
    phase: "1. Before False Ceiling Closes (T minus 4 to 6 weeks)",
    items: [
      "Lock desk counts, conference rooms, biometric doors, IP CCTV angles, and ceiling Wi-Fi 6 AP points on the CAD drawing.",
      "Coordinate conduit routing with electrical and interior contractors so Cat6/Cat6A runs keep separation from heavy power trays.",
      "Confirm wall-mount or floor rack placement, AC exhaust airflow, and dedicated raw/UPS power points inside the IT closet.",
    ],
  },
  {
    phase: "2. Building Management & Night-Work Permits",
    items: [
      "Fort heritage buildings, BKC Grade-A towers, Lower Parel mill compounds, and Thane business parks normally restrict drilling to nights or weekends.",
      "Submit vendor GST, crew ID proofs, work permits, and material gate passes early to avoid idle contractor days.",
      "Verify riser shaft access if you need ISP fiber brought from the basement telecom room to your floor rack.",
    ],
  },
  {
    phase: "3. Cable Quality & Anti-CCA Verification",
    items: [
      "Reject unbranded Copper-Clad Aluminum (CCA) rolls. CCA cracks on tight bends, increases heat on PoE+ runs, and causes packet loss on Teams calls.",
      "Inspect printed jacket markings and reel weight for 100% solid bare copper Cat6 or Cat6A before pulling begins.",
      "Terminate every desk drop into numbered patch panels inside the rack, never straight into switch ports with loose plugs.",
    ],
  },
  {
    phase: "4. Dual-ISP Failover & Testing Sign-Off",
    items: [
      "Bring two separate fiber ISPs (different physical entry paths when available) into a dual-WAN hardware firewall for automatic failover.",
      "Collect a port-by-port labeling sheet and Fluke continuity/certification test report before the false ceiling closes.",
      "Test guest VLAN isolation, Wi-Fi roaming across cabins, UPS battery changeover, and printer static IPs during soft launch.",
    ],
  },
];

const corridorNotes = [
  {
    corridor: "Fort, Kala Ghoda & Nariman Point",
    notes: "Older masonry walls block 5 GHz Wi-Fi quickly; plan tighter AP spacing and neat surface raceways where heritage walls restrict chasing.",
  },
  {
    corridor: "BKC, Worli & Lower Parel",
    notes: "High glass-partition density and strict tower work-window permits; book riser access and weekend cabling slots 2 weeks in advance.",
  },
  {
    corridor: "Andheri, Powai & Goregaon",
    notes: "Fast-growing SaaS and agency offices often expand headcount within 12 months; pull 15% extra Cat6 drops and size PoE+ switches with spare ports.",
  },
  {
    corridor: "Thane & Navi Mumbai",
    notes: "Larger floor plates and warehouse-adjacent offices benefit from fiber uplinks between floor racks and ruggedized PoE cameras at entry gates.",
  },
];

const faqs = [
  {
    question: "When should IT cabling contractors join a new Mumbai office interior project?",
    answer:
      "Bring your IT integrator in before ceiling framing and gypsum closure begin, typically 4 to 6 weeks before move-in. Once ceilings and glass partitions are sealed, pulling clean copper drops costs far more and delays launch.",
  },
  {
    question: "Why do contractors warn against CCA cables in PoE+ office networks?",
    answer:
      "Copper-Clad Aluminum (CCA) has higher electrical resistance than solid pure copper. When powering ceiling Wi-Fi 6 access points, IP phones, or CCTV cameras over PoE+, CCA creates voltage drop, heat buildup, and flaky link speeds.",
  },
  {
    question: "Do Fort and BKC buildings allow daytime drilling for IT racks and conduits?",
    answer:
      "Most commercial towers restrict noisy drilling and core cutting to post-7 PM weekday windows or Sundays. Planning permits and material entry ahead of time keeps deployment on schedule.",
  },
  {
    question: "Can Lalani Computers supply laptops, cabling, firewalls, and AMC together?",
    answer:
      "Yes. From our Fort, Mumbai office we coordinate structured cabling, PoE+ switching, Wi-Fi 6, firewalls, bulk business laptops, UPS backup, and post-handover AMC under one GST procurement desk.",
  },
];

export default function MumbaiOfficeReadinessGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "datePublished": "2026-12-26",
        "dateModified": "2026-12-27",
        headline: "Mumbai Office Tower IT Readiness Guide: Cabling, Permits & ISP",
        description:
          "Pre-move IT checklist for Mumbai commercial towers in Fort, BKC, Lower Parel and Thane covering pre-ceiling cabling, night-work rules, pure copper vs CCA, and Fluke sign-off.",
        author: { "@id": "https://www.lalanicomputers.com/#organization" },
        publisher: { "@id": "https://www.lalanicomputers.com/#organization" },
        mainEntityOfPage: "https://www.lalanicomputers.com/solutions/office-setup/mumbai-office-it-readiness-guide",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.lalanicomputers.com/solutions" },
          { "@type": "ListItem", position: 3, name: "Office IT Setup", item: "https://www.lalanicomputers.com/solutions/office-setup" },
          { "@type": "ListItem", position: 4, name: "Mumbai Office IT Readiness Guide", item: "https://www.lalanicomputers.com/solutions/office-setup/mumbai-office-it-readiness-guide" },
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
          <Link href="/solutions" className="hover:text-primary transition-colors">Solutions</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link href="/solutions/office-setup" className="hover:text-primary transition-colors">Office IT Setup</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-primary">Mumbai Tower Readiness Guide</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">
              Mumbai Office Tower IT Readiness Guide
            </Typography>
            <Typography variant="lead">
              A practical field checklist for opening or relocating an office in Fort, BKC, Lower Parel, Andheri, Powai, Navi Mumbai, or Thane without cabling rework or missed move-in dates.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" className="mt-4" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            To avoid reopening finished ceilings, start IT coordination 4 to 6 weeks before handover. Confirm building drilling permits and riser access early, mandate 100% solid copper Cat6 or Cat6A instead of CCA cable, schedule Fluke drop testing before move-in, and land two ISPs on a dual-WAN firewall.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {towerChecklist.map((block) => (
              <FadeIn key={block.phase}>
                <div className="bg-warm-bg1/40 rounded-2xl p-6 border border-primary/10 h-full">
                  <Typography variant="h2" className="text-lg md:text-xl text-primary mb-4">
                    {block.phase}
                  </Typography>
                  <ul className="space-y-3 text-sm text-text-dark/85">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 border border-primary/15 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <ShieldAlert className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-xl md:text-2xl">
                Quick Spot Check: Solid Copper vs. CCA Cable
              </Typography>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-3 px-4 font-semibold">Check</th>
                    <th className="py-3 px-4 font-semibold">100% Solid Pure Copper</th>
                    <th className="py-3 px-4 font-semibold">Fake / CCA Cable (Avoid)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-primary">PoE+ Safety</td>
                    <td className="py-3 px-4">Rated for Wi-Fi 6 APs, IP phones &amp; CCTV</td>
                    <td className="py-3 px-4">Higher resistance, heats up, drops voltage</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-primary">Bend Durability</td>
                    <td className="py-3 px-4">Holds shape cleanly inside ceiling trays</td>
                    <td className="py-3 px-4">Brittle aluminum core snaps during pulls</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-primary">Fluke Test Pass</td>
                    <td className="py-3 px-4">Passes Cat6 / Cat6A certification cleanly</td>
                    <td className="py-3 px-4">Fails NEXT / attenuation checks over distance</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-2xl">Notes by Mumbai Business Corridor</Typography>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {corridorNotes.map((row) => (
                <div key={row.corridor} className="bg-warm-bg1/50 rounded-xl p-5 border border-primary/10">
                  <Typography variant="h3" className="text-base text-primary mb-1.5">{row.corridor}</Typography>
                  <p className="text-sm text-text-dark/80 leading-relaxed">{row.notes}</p>
                </div>
              ))}
            </div>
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
        <div className="max-w-4xl mx-auto text-center bg-warm-bg1/60 p-8 rounded-3xl border border-primary/10">
          <Typography variant="h2" className="text-2xl mb-3">Planning a Move or New Branch in Mumbai?</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6 max-w-2xl mx-auto">
            Draft your switch, AP, and cabling quantities first or share your floor plan with our Fort, Mumbai engineering desk for a complete BOM quote.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/solutions/office-network-setup-india" className={buttonClasses()}>Open Network BOM Estimator</Link>
            <Link href="/products/office-electronics/boardroom-video-conferencing-guide" className={buttonClasses({ variant: "secondary" })}>Boardroom AV Guide</Link>
            <Link href="/solutions/office-setup" className={buttonClasses({ variant: "secondary" })}>Turnkey Office IT Setup</Link>
            <Link href="/solutions/data-center" className={buttonClasses({ variant: "secondary" })}>Server Room Refresh</Link>
            <Link href="/solutions/office-setup/startup-checklist-2026" className={buttonClasses({ variant: "secondary" })}>2027 Startup IT Checklist</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

