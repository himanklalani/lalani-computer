import React from "react";
import { Metadata } from "next";
import { GuideLayout } from "@/components/ui/GuideLayout";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/surveillance-security/cctv-buying-guide",
  title: "CCTV & Biometric Security Guide | Office Setup",
  description:
    "Plan IP CCTV cameras, NVR retention, PoE switch budgets & biometric access control for offices, warehouses & multi-floor buildings in Mumbai.",
  type: "article",
});

export default function GuidePage() {
  return (
    <GuideLayout
      canonicalPath="/solutions/surveillance-security/cctv-buying-guide"
      breadcrumbParent={{ name: "Surveillance & Security", href: "/solutions/surveillance-security" }}
      datePublished="2026-12-26"
      dateModified="2026-12-27"
      reviewedLabel="27 Dec 2026"
      breadcrumbTopic="CCTV & Security Guide"
      title="CCTV & Security Buying Guide"
      description="Design an IP camera and access-control layout with clear night footage, PoE power budgeting, and adequate NVR retention."
      introTitle="The End of Analog DVRs"
      introParagraphs={[
        "Coaxial analog CCTV systems limit image clarity and require separate power runs for each camera. IP cameras run over standard Cat6 Ethernet cabling, support PoE power from a managed switch, and store indexed HD or 4K footage on a centralized NVR."
      ]}
      sections={[
        {
          title: "IP Cameras & NVRs",
          intro: "IP surveillance simplifies cabling and retention planning across multi-floor offices.",
          bullets: [
            {
              title: "PoE Simplification",
              desc: "Power over Ethernet (PoE) means a single CAT6 cable delivers both data and electricity to the camera. No more bulky power adapters at every camera location."
            },
            {
              title: "Network Video Recorders (NVR)",
              desc: "Instead of older analog DVRs, IP systems record to dedicated NVRs (like Hikvision or CP Plus) fitted with surveillance hard drives built for 24/7 continuous writes."
            },
            {
              title: "Edge AI",
              desc: "Modern IP cameras can automatically detect line-crossing, recognize license plates, and trigger alarms if someone enters a restricted zone after hours, without requiring a human to watch the screen."
            }
          ]
        },
        {
          title: "Biometric Access Control",
          intro: "Keys can be copied. Passwords can be shared. Biometrics cannot.",
          bullets: [
            {
              title: "Time & Attendance (T&A)",
              desc: "Integrate fingerprint or facial recognition terminals (e.g., eSSL or Matrix) directly into your HR payroll software to automate attendance tracking and eliminate 'buddy punching.'"
            },
            {
              title: "Door Access",
              desc: "Secure server rooms, executive offices, and main entrances with electromagnetic (EM) locks tied to biometric or RFID card readers."
            }
          ]
        },
        {
          title: "Network Isolation & Security",
          intro: "Putting cameras on your main corporate network is a massive security risk.",
          bullets: [
            {
              title: "VLAN Segmentation",
              desc: "Your surveillance system must run on a completely isolated Virtual LAN (VLAN). Even if someone unplugs a camera in the lobby and plugs a laptop into the ethernet cable, they will not be able to access your corporate servers or internet."
            }
          ]
        }
      ]}
      conclusionTitle="See Everything. Secure Everywhere."
      conclusionParagraphs={[
        "A modern surveillance system is a proactive deterrent, not just a reactive recording tool. Secure your premises with enterprise-grade optics and access control."
      ]}
      ctaTitle="Ready to Secure Your Facility?"
      ctaDescription="From a 4-camera office setup to a 200-camera warehouse layout, our engineers plan and install clean IP CCTV and access control systems."
      ctaButtonText="Book a Security Audit"
      ctaWhatsAppMessage="Hi Lalani Computers, I need to discuss a CCTV and Biometric access control setup. Can we schedule a site visit?"
    />
  );
}
