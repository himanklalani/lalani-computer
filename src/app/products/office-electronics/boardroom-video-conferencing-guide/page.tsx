import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { ChevronRight, CheckCircle2, MonitorPlay } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/products/office-electronics/boardroom-video-conferencing-guide",
  title: "Boardroom AV & Video Conferencing Guide (2027)",
  description:
    "Plan meeting room AV kits for Indian offices: huddle, mid & boardroom camera, mic, display & table-box cabling for Teams and Zoom. Pan-India GST supply.",
  type: "article",
});

const roomMatrix = [
  {
    room: "Huddle Room (4 to 6 seats)",
    display: "55 to 65 inch Commercial 4K Display (LFD)",
    videoAudio: "All-in-one USB/appliance video bar (Logitech MeetUp / Poly Studio)",
    cabling: "1x HDMI + 1x USB-C table drop, concealed power behind display",
    notes: "Keep walls treated with curtains or acoustic panels to stop echo.",
  },
  {
    room: "Mid Conference Room (8 to 12 seats)",
    display: "75 to 86 inch Commercial LFD or Epson / BenQ Short-Throw Projector",
    videoAudio: "4K auto-framing bar + 1 to 2 expansion table/ceiling mics",
    cabling: "Under-table HDMI/USB-C pop-up box + hardwired Cat6 for codec",
    notes: "Verify brightness against glass-wall sunlight before picking projector vs. LFD.",
  },
  {
    room: "Executive Boardroom (14 to 24 seats)",
    display: "Dual 75 to 86 inch LFDs or High-Lumen Epson / BenQ Laser Projector",
    videoAudio: "PTZ optical-zoom camera + ceiling array mics + DSP speakers (Cisco Webex / Poly / Logitech)",
    cabling: "Dual Cat6 drops to credenza rack, floor box power, isolated AV VLAN",
    notes: "Coordinate table cutouts and conduit routing before interiors close.",
  },
];

const avChecks = [
  "Match camera field of view to actual seat distance so far-end attendees sit clearly in frame.",
  "Hardwire Teams or Zoom room appliances over Cat6 PoE rather than relying on shared guest Wi-Fi.",
  "Size acoustic absorption first in glass-walled meeting rooms; expensive mics cannot fix hard-glass echo alone.",
  "Keep one spare USB-C to HDMI adapter plus labeled wall plates inside every room credenza.",
  "Protect displays, codecs, and amplifiers with clean surge protection or dedicated online UPS feed.",
];

const faqs = [
  {
    question: "Should a glass-walled conference room use a laser projector or a commercial LFD screen?",
    answer:
      "Commercial 4K Large Format Displays (LFDs) normally look sharper in bright glass-walled Mumbai offices where ambient light washes out projectors. Projectors make sense in larger auditoriums or training rooms above 100 inches diagonal.",
  },
  {
    question: "Which video conferencing brands work cleanly with Microsoft Teams and Zoom?",
    answer:
      "Logitech, Poly, and Cisco Webex offer certified room bars, touch controllers, and PTZ cameras designed for Microsoft Teams Rooms and Zoom Rooms.",
  },
  {
    question: "Do you supply boardroom AV and displays outside Mumbai?",
    answer:
      "Yes. All commercial displays, laser projectors, video conferencing bars, and office electronics supply pan-India with GST invoicing.",
  },
];

export default function BoardroomAvGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "datePublished": "2026-12-27",
        "dateModified": "2026-12-27",
        headline: "Boardroom AV & Meeting Room Video Conferencing Guide (2027)",
        description:
          "Room-size kit matrix for huddle, mid conference, and boardroom AV deployments covering Teams/Zoom cameras, mics, displays, and table-box cabling.",
        author: { "@id": "https://www.lalanicomputers.com/#organization" },
        publisher: { "@id": "https://www.lalanicomputers.com/#organization" },
        mainEntityOfPage: "https://www.lalanicomputers.com/products/office-electronics/boardroom-video-conferencing-guide",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Products", item: "https://www.lalanicomputers.com/products" },
          { "@type": "ListItem", position: 3, name: "Office Electronics", item: "https://www.lalanicomputers.com/products/office-electronics" },
          { "@type": "ListItem", position: 4, name: "Boardroom AV Guide", item: "https://www.lalanicomputers.com/products/office-electronics/boardroom-video-conferencing-guide" },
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
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link href="/products/office-electronics" className="hover:text-primary transition-colors">Office Electronics</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-primary">Boardroom AV Guide</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">
              Boardroom AV &amp; Video Conferencing Guide (2027)
            </Typography>
            <Typography variant="lead">
              Size displays, cameras, microphones, and table-box cabling accurately for huddle rooms, mid-sized conference rooms, and executive boardrooms without paying for mismatched AV hardware.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" className="mt-4" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Match meeting room AV to headcount and room acoustics before buying. Huddle rooms for 4 to 6 people run cleanly on an all-in-one video bar and 55 to 65 inch commercial display, while 14 to 24 seat boardrooms need PTZ optics, ceiling or DSP microphones, hardwired Cat6 drops, and dual displays.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl mb-6 text-center">
              Meeting Room AV Kit Matrix
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[760px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Room Size</th>
                    <th className="py-4 px-5 font-semibold">Display / Projection</th>
                    <th className="py-4 px-5 font-semibold">Camera &amp; Audio</th>
                    <th className="py-4 px-5 font-semibold">Cabling Scope</th>
                    <th className="py-4 px-5 font-semibold">Design Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {roomMatrix.map((row) => (
                    <tr key={row.room} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary whitespace-nowrap">{row.room}</td>
                      <td className="py-4 px-5">{row.display}</td>
                      <td className="py-4 px-5">{row.videoAudio}</td>
                      <td className="py-4 px-5">{row.cabling}</td>
                      <td className="py-4 px-5 text-xs">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10">
            <div className="flex items-center gap-3 mb-4">
              <MonitorPlay className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-xl">Pre-Installation AV Checklist</Typography>
            </div>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {avChecks.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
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
          <Typography variant="h2" className="text-2xl mb-3">Equipping Meeting Rooms in Mumbai or Across India?</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Share room dimensions, seating count, and Teams/Zoom preference for a GST hardware BOM supplied pan-India.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className={buttonClasses()}>Request an AV Quote</Link>
            <Link href="/products/office-electronics" className={buttonClasses({ variant: "secondary" })}>Office Electronics</Link>
            <Link href="/solutions/office-setup" className={buttonClasses({ variant: "secondary" })}>Turnkey Office IT Setup</Link>
            <Link href="/solutions/office-setup/mumbai-office-it-readiness-guide" className={buttonClasses({ variant: "secondary" })}>Mumbai Tower Guide</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

