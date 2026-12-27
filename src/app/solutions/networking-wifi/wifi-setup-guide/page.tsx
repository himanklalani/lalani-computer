import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { GuideLayout } from "@/components/ui/GuideLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/networking-wifi/wifi-setup-guide",
  title: "Enterprise Wi-Fi Setup Guide | Lalani Computers",
  description:
    "Plan high-density Wi-Fi 6/6E networks with RF heatmapping, PoE+ ceiling APs, guest VLAN isolation & smooth floor roaming across Mumbai offices.",
  type: "article",
});

export default function GuidePage() {
  return (
    <GuideLayout
      canonicalPath="/solutions/networking-wifi/wifi-setup-guide"
      breadcrumbParent={{ name: "Networking & Wi-Fi", href: "/solutions/networking-wifi" }}
      datePublished="2026-12-26"
      dateModified="2026-12-27"
      reviewedLabel="27 Dec 2026"
      breadcrumbTopic="Wi-Fi Setup Guide"
      title="Enterprise Wi-Fi Setup Guide"
      description="Fix dead zones, dropped calls, and unmanaged guest passwords with properly mapped enterprise Wi-Fi 6/6E access points."
      introTitle="The Consumer Router Myth"
      introParagraphs={[
        "Buying the most expensive 'gaming router' from a retail store and dropping it in the middle of a 5,000 sq ft office is a recipe for disaster. Consumer routers are designed to connect 10-15 devices in a house. When 50 employees walk in with laptops, smartphones, and smartwatches, the router gets overwhelmed, overheats, and drops packets."
      ]}
      sections={[
        {
          title: "Distributed Access Points (APs)",
          intro: "Enterprise Wi-Fi relies on an ecosystem of access points acting as one unified brain.",
          bullets: [
            {
              title: "Ceiling Mounts",
              desc: "Deploy PoE-powered APs (like Ubiquiti UniFi, Aruba, or Ruckus) on the ceiling. This provides a clear line of sight to devices, eliminating interference from desks and filing cabinets."
            },
            {
              title: "Controller-Managed Roaming",
              desc: "With a managed controller, employees can walk from the conference room to the cafeteria on a VoIP call while their device hands off to the nearest AP without dropping the call."
            }
          ]
        },
        {
          title: "High-Density Engineering",
          intro: "It's not just about coverage; it's about capacity.",
          bullets: [
            {
              title: "Wi-Fi 6 (802.11ax)",
              desc: "Standardize on Wi-Fi 6. It isn't just faster; it uses OFDMA technology to efficiently pack data for multiple devices into a single transmission, drastically reducing latency in crowded offices."
            },
            {
              title: "Heatmapping",
              desc: "Stop guessing where to put APs. Professional deployments begin with a predictive RF heatmap to analyze wall density (glass vs. concrete) and perfectly position APs to eliminate dead zones."
            }
          ]
        },
        {
          title: "Secure Guest Networks",
          intro: "Never give visitors the password to your corporate network.",
          bullets: [
            {
              title: "Captive Portals",
              desc: "Set up a dedicated Guest SSID. When visitors connect, they are greeted by a branded splash page (Captive Portal) requiring an email address or SMS OTP to access the internet."
            },
            {
              title: "Client Isolation",
              desc: "Ensure 'Client Isolation' is turned on for the guest network. This prevents a visitor's infected laptop from scanning and spreading malware to other devices on the network."
            }
          ]
        }
      ]}
      conclusionTitle="Build Reliable Office Wi-Fi"
      conclusionParagraphs={[
        "A properly mapped Wi-Fi deployment stays fast, quiet, and separated by VLAN for staff and guests.",
        (
          <span key="wifi-hub-links">
            Explore our{" "}
            <Link href="/solutions/networking-wifi" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              Enterprise Wi-Fi &amp; Managed WLAN service
            </Link>{" "}
            or draft access-point and PoE+ switch quantities in the{" "}
            <Link href="/solutions/office-network-setup-india#bom-estimator" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              Office Network BOM Estimator
            </Link>.
          </span>
        )
      ]}
      ctaTitle="Need a Wi-Fi Site Survey?"
      ctaDescription="Send us your floor plan. Our wireless architects will run a predictive heatmap and provide a customized AP layout and quotation."
      ctaButtonText="Request a Heatmap Survey"
      ctaWhatsAppMessage="Hi Lalani Computers, we need to upgrade our office Wi-Fi. Can we arrange a heatmapping and consultation?"
    />
  );
}
