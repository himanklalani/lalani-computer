# SEO Authority Expansion Plan & 30-Day Backlog

**Last Updated:** 27 December 2026  
**Live Scope:** Fort, Mumbai (`59, Janmabhoomi Marg, Janmabhoomi Bhavan, Kala Ghoda, Fort, Mumbai, Maharashtra 400001`) is the only physical office. Hardware repairs serve **Mumbai MMR only**. All non-repair hardware supply, workstations, networking, AV, storage, and colocation serve **pan-India** with GST invoicing. Public email stays `lalanics@yahoo.co.in`.

---

## Completed Now (`85ac3dd`, `81` -> `88` Static Pages)

- **Phase 1 (E-E-A-T Byline, Dates & Breadcrumbs):**
  - Added `src/components/ui/ArticleByline.tsx` and upgraded `src/components/ui/GuideLayout.tsx` (`datePublished`, `dateModified`, `canonicalPath`, `breadcrumbParent`, `#organization` `@id` refs).
  - Applied visible `<ArticleByline />` and honest `datePublished` / `dateModified` across all **19 existing guides** (`10` `GuideLayout` + `9` standalone `Article` pages).
  - Added missing `BreadcrumbList` JSON-LD on `/clients`, `/clients/industries/healthcare`, and `/solutions/surveillance-security`.
- **Phase 2 (Workstation Verticals & Tool #5):**
  - Added `src/components/tools/WorkstationSpecBuilder.tsx` (spec-sheet only, zero guessed INR, 2-row action bar, `workstation_builder_used` firing only on Copy / WhatsApp / Quote handoff).
  - Embedded `#workstation-builder` on `/solutions/custom-pc-builds` (`SoftwareApplication` schema, `price: "0"`, 40 to 60 word answer-first summary, cleaned hyphen ranges).
  - Added 4 workload pages:
    - `/solutions/custom-pc-builds/cad-3d-rendering-workstations`
    - `/solutions/custom-pc-builds/ai-ml-gpu-workstations`
    - `/solutions/custom-pc-builds/trading-desk-pcs`
    - `/solutions/custom-pc-builds/video-editing-workstations` (NAS link points to `storage-buying-guide`)
- **Phase 3 (2 High-ROI Comparison Guides):**
  - `/solutions/office-network-setup-india/cat6-vs-cat6a-vs-fiber`
  - `/products/computing/commercial-vs-consumer-laptops`
- **Phase 4 (Repair Policy Hub):**
  - `/repair/repair-warranty-and-sla-policy` (Mumbai MMR only, exact diagnostic fee & loaner terms below, 30-day labor vs OEM part warranty, no unauthorized wiping, turnaround table).
- **Sitemap & AI Context:** Updated `src/app/sitemap.ts` (7 new routes + selective `2026-12-27` `lastModified` on edited pages) and `public/llms.txt`.

### Confirmed Factual Policy Wording (Keep Consistent Everywhere)
- **Diagnostic / Visit Fee:** `"Diagnostic and visit fee applicability is confirmed upfront before dispatch based on Mumbai MMR zone and device type; repair work proceeds only after written quote approval."`
- **Loaner Laptop Policy:** `"Standby or loaner systems are not guaranteed for one-off repairs; availability for active corporate AMC contracts depends on stock and contract terms."`
- **Software / Tally Guardrail:** Do not imply Tally or software support anywhere. Only mention OS/data storage where strictly necessary for hardware upgrades or imaging.

---

## Permanently Dropped (Do Not Build Now or Later)

- `/products/networking-security/fortinet-vs-sophos-firewall-india`
- `/solutions/storage-server-supplier-mumbai/synology-vs-qnap-nas`
- Software, Microsoft 365, Endpoint Security, Tally/ERP Server, and Managed Print (MPS) bundles
- Brand-authorized distributor/procurement pages (Synology/QNAP/Dell/HPE/Fortinet/Cisco)

---

## 30-Day Deferred Backlog (Review Late Jan 2027 After GSC Indexing & Clicks)

Build only after Google Search Console shows clean indexing and click movement on our current `88`-page site:

1. **Optional Comparison Guide:**
   - `/products/networking-security/managed-vs-unmanaged-switches` (VLAN isolation, PoE power budget visibility, STP loop protection, when unmanaged <10 seats vs mandatory managed).
2. **4 Long-Tail Hardware Troubleshooting Guides** *(strictly hardware-focused, zero Tally/software mentions; hold 30 days so `/repair`, `/repair/laptop-desktop-repairs`, `/repair/motherboard-component-repair`, and brand repair pages rank cleanly without cannibalization)*:
   - `/repair/laptop-hinge-repair-guide` (tape vs epoxy vs brass-insert mount fabrication)
   - `/repair/laptop-short-circuit-diagnostic-checklist` (no-power triage, 19V rail / BIOS chip diagnostics vs board replacement)
   - `/repair/hdd-to-nvme-ssd-clone-guide` (M.2 NVMe vs SATA slot limits, cloning vs clean OS reinstall for storage upgrades)
   - `/solutions/networking-wifi/wifi-repeaters-vs-access-points-mumbai` (glass/concrete attenuation, ceiling PoE+ Wi-Fi 6 APs vs repeaters)
3. **Reference Deployment Blueprints + Inline SVG Diagrams (`DeploymentDiagram.tsx`):**
   - Wait until 2 to 3 real anonymized project facts are confirmed (zero fabricated client names, ticket counts, or `%` savings).
   - **Important path rule:** Do **not** label representative templates as "Case Studies" under `/clients/case-studies`. Place reference architecture templates under **`/solutions/deployment-blueprints`** (e.g., `40-Seat BKC Office Network Blueprint | Lalani`, `South Mumbai Office IT AMC Blueprint`, `Pan-India Corporate Laptop Dispatch Blueprint`).
4. **`/resources` Hub + 3 Printable A4 PDF Checklists** *(wait until active outreach to Mumbai coworking spaces, commercial brokers, and interior designers)*:
   - `mumbai-office-move-in-it-checklist.pdf`
   - `pre-amc-it-audit-sheet.pdf`
   - `fluke-cat6-acceptance-signoff-form.pdf`
   - **Important SEO rule:** Serve `/downloads/*.pdf` with **`X-Robots-Tag: noindex`** header (or clickable `/contact` footer links) so raw PDFs never outrank `/resources`.

---

## Standing Editorial & Technical Rules

- **Humanized copy:** Direct Fort, Mumbai trader/engineer voice; zero banned buzzwords (`seamless`, `robust`, `cutting-edge`, `empower`, `unlock`, `crucial`, `pivotal`, `state-of-the-art`, etc.); zero fabricated prices/stats/reviews/OEM partner tiers.
- **Punctuation & UI:** Zero em-dashes, zero prose en-dashes, zero spaced hyphens (` - `), zero emojis, zero eyebrows/pills/green dots/`LIVE` badges/rentals.
- **Layout & Accessibility:** Use `buttonClasses()` directly on `<Link>`/`<a>` (0 nested buttons), 2-row action bars on interactive tools, `flex-wrap` on breadcrumbs and button rows, `scroll-mt-24` on hash anchors, `overflow-x-auto` on tables.
- **SEO & Freshness:** Unique titles `45 to 60` chars (`2027` or evergreen), descriptions `125 to 155` chars, 40 to 60 word answer-first blocks, `datePublished` / `dateModified` on articles, selective `sitemap.ts` `lastModified`, `0` active orphans.
- **Entity Isolation & Containment:** Unrelated company names strictly on `/about` only; keep `/buyback` and server colocation live and untouched; keep `report.md` and `gsc_seo_ai_visibility_report.md` gitignored.
