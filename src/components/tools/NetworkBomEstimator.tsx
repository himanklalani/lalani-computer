"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowRight, Network } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

type PartitionType = "open" | "mixed" | "concrete";
type CablingGrade = "cat6" | "cat6a";
type IspSetup = "single" | "dual";

const SEAT_PRESETS = [15, 30, 60, 100, 150];

export function NetworkBomEstimator() {
  const [seats, setSeats] = useState<number>(30);
  const [floors, setFloors] = useState<number>(1);
  const [areaSqFt, setAreaSqFt] = useState<number>(2500);
  const [partitions, setPartitions] = useState<PartitionType>("mixed");
  const [ispSetup, setIspSetup] = useState<IspSetup>("dual");
  const [cablingGrade, setCablingGrade] = useState<CablingGrade>("cat6");
  const [cctvCameras, setCctvCameras] = useState<number>(4);
  const [ipPhones, setIpPhones] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const bom = useMemo(() => {
    const safeSeats = Math.max(5, Math.min(300, seats || 5));
    const safeFloors = Math.max(1, Math.min(10, floors || 1));
    const safeArea = Math.max(400, Math.min(40000, areaSqFt || 400));
    const safeCctv = Math.max(0, Math.min(64, cctvCameras || 0));
    const safePhones = Math.max(0, Math.min(150, ipPhones || 0));

    const coveragePerAp =
      partitions === "open" ? 1300 : partitions === "mixed" ? 950 : 650;
    const apByArea = Math.ceil(safeArea / coveragePerAp);
    const apByDensity = Math.ceil(safeSeats / 28);
    const apCount = Math.max(2, safeFloors, apByArea, apByDensity);

    const printerConferenceDrops = Math.max(2, Math.ceil(safeSeats / 20));
    const rawDrops = safeSeats + apCount + safeCctv + safePhones + printerConferenceDrops;
    const totalDrops = Math.ceil(rawDrops * 1.15);

    const floorRunMultiplier = safeFloors > 1 ? 35 : 30;
    const cableMeters = totalDrops * floorRunMultiplier;
    const cableBoxes = Math.ceil(cableMeters / 305);

    const poePortsNeeded = apCount + safeCctv + safePhones;
    let switchSummary = "";
    let switchCount = 1;
    let patchPanels = 1;

    if (totalDrops <= 22) {
      switchCount = 1;
      switchSummary = "1x 24-Port Gigabit PoE+ Managed Switch";
      patchPanels = 1;
    } else if (totalDrops <= 44) {
      switchCount = 1;
      switchSummary = "1x 48-Port Gigabit PoE+ Managed Switch";
      patchPanels = 2;
    } else {
      const access48 = Math.ceil(totalDrops / 42);
      switchCount = access48;
      switchSummary =
        poePortsNeeded > 24 || access48 >= 2
          ? `${access48}x 48-Port Managed PoE+ Switches (10G SFP+ uplinks)`
          : `${access48}x 48-Port Managed Switches`;
      patchPanels = Math.ceil(totalDrops / 24);
    }

    if (safeFloors > 1) {
      switchSummary += `; add fiber uplink between ${safeFloors} floors`;
    }

    let firewallClass = "Entry UTM Firewall (FortiGate / Sophos class)";
    if (safeSeats > 120) {
      firewallClass = "Active-Passive HA Firewall Cluster (dual-WAN, VLAN segmentation)";
    } else if (safeSeats > 45) {
      firewallClass = "Mid-Range HA-Ready NGFW Firewall (dual-WAN failover & VPN)";
    } else if (ispSetup === "dual") {
      firewallClass = "Entry/Mid NGFW Firewall with Dual-WAN Failover";
    }

    const estimatedNetworkWatts =
      switchCount * 140 +
      apCount * 16 +
      safeCctv * 10 +
      safePhones * 5 +
      (safeSeats > 45 ? 120 : 60) +
      (safeCctv > 0 ? 60 : 0);

    let upsSizing = "1 kVA Online UPS (with external/internal battery per runtime need)";
    if (estimatedNetworkWatts > 2200 || safeFloors >= 4) {
      upsSizing = "6 kVA Online UPS (central rack) or floor-wise 2 kVA Online UPS units";
    } else if (estimatedNetworkWatts > 1200 || safeFloors >= 2) {
      upsSizing = "3 kVA Online UPS for core rack, NVR & switching";
    } else if (estimatedNetworkWatts > 600) {
      upsSizing = "2 kVA Online UPS for PoE+ switch, firewall & Wi-Fi rack";
    }

    let rackSize = "6U or 9U Wall-Mount Rack with Cable Managers";
    if (switchCount >= 3 || safeSeats >= 100 || safeFloors >= 3) {
      rackSize =
        safeFloors > 1
          ? `24U to 42U Main Floor Rack + ${safeFloors - 1}x Wall-Mount IDF Rack(s)`
          : "24U to 42U Floor-Standing Rack with Dual PDUs";
    } else if (switchCount === 2 || safeSeats >= 45 || safeCctv >= 8 || safeFloors === 2) {
      rackSize =
        safeFloors === 2
          ? "12U Main Rack + 6U/9U Secondary Floor Rack"
          : "12U or 15U Wall-Mount Rack with Patch Panels";
    }

    let timeline = "2 to 3 business days";
    if (safeSeats > 100 || safeFloors >= 3) {
      timeline = "2 to 4 weeks (phased floor execution)";
    } else if (safeSeats > 50 || safeFloors === 2) {
      timeline = "1 to 2 weeks";
    } else if (safeSeats > 25) {
      timeline = "4 to 6 business days";
    }

    const gradeLabel =
      cablingGrade === "cat6a"
        ? "Cat6A 100% Solid Copper (10G ready)"
        : "Cat6 100% Solid Copper (zero CCA)";

    const nvrNote =
      safeCctv > 0
        ? `${safeCctv <= 8 ? "8" : safeCctv <= 16 ? "16" : safeCctv <= 32 ? "32" : "64"}-Channel PoE NVR + surveillance HDDs`
        : "Not required in this draft";

    const lines = [
      `Office Network BOM Draft (${safeSeats} seats, ${safeFloors} floor${safeFloors > 1 ? "s" : ""}, ${safeArea} sq ft)`,
      `Partition Profile: ${partitions === "open" ? "Open Plan" : partitions === "mixed" ? "Mixed Glass & Drywall" : "Concrete Cabins"}`,
      `ISP Setup: ${ispSetup === "dual" ? "Dual-ISP Automatic Failover" : "Single ISP"}`,
      `Cabling: ${totalDrops} labeled drops (includes 15% expansion buffer), approx. ${cableBoxes}x 305m boxes of ${gradeLabel}`,
      `Access Points: ${apCount}x Ceiling-mounted Wi-Fi 6 PoE+ APs`,
      `Switching: ${switchSummary} + ${patchPanels}x 24-port patch panels`,
      `Firewall: ${firewallClass}`,
      `Rack Layout: ${rackSize}`,
      `Rack UPS Sizing: ${upsSizing}`,
      `CCTV / NVR: ${nvrNote}`,
      `Estimated Install Window: ${timeline}`,
      "Note: Spec-sheet draft only. Final Bill of Materials and GST quote follow floor-plan review or site survey.",
    ];

    return {
      safeSeats,
      safeFloors,
      safeArea,
      apCount,
      totalDrops,
      cableBoxes,
      switchSummary,
      switchCount,
      patchPanels,
      firewallClass,
      rackSize,
      upsSizing,
      nvrNote,
      timeline,
      gradeLabel,
      summaryText: lines.join("\n"),
    };
  }, [seats, floors, areaSqFt, partitions, ispSetup, cablingGrade, cctvCameras, ipPhones]);

  const handleCopy = async () => {
    trackEvent("bom_estimator_used", {
      action: "copy",
      seats: bom.safeSeats,
      floors: bom.safeFloors,
      cabling_grade: cablingGrade,
      ap_count: bom.apCount,
      switch_count: bom.switchCount,
    });
    try {
      await navigator.clipboard.writeText(bom.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/919323332850?text=${encodeURIComponent(
    `Hi Lalani Computers, please review this Office Network BOM draft and share a GST quote:\n\n${bom.summaryText}`
  )}`;

  return (
    <div className="bg-white rounded-3xl border border-primary/15 shadow-lg overflow-hidden">
      <div className="bg-primary text-white px-6 py-5 md:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
            <Network className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold text-white leading-tight">
              Office Network BOM Estimator
            </h3>
            <p className="text-xs text-white/80">
              Hardware spec-sheet quantities only. Zero guessed rupee pricing.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="bom-seats" className="text-sm font-semibold text-text-dark">
                Workstation / Seat Count
              </label>
              <span className="text-sm font-bold text-primary">{seats} seats</span>
            </div>
            <input
              id="bom-seats"
              type="range"
              min={5}
              max={250}
              step={5}
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {SEAT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSeats(preset)}
                  className={`px-3 py-1 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    seats === preset
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/50 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  {preset} seats
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="bom-floors" className="text-sm font-semibold text-text-dark block mb-1.5">
                Floors
              </label>
              <input
                id="bom-floors"
                type="number"
                min={1}
                max={10}
                value={floors}
                onChange={(e) => setFloors(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>

            <div>
              <label htmlFor="bom-area" className="text-sm font-semibold text-text-dark block mb-1.5">
                Total Area (sq ft)
              </label>
              <input
                id="bom-area"
                type="number"
                min={400}
                max={40000}
                step={100}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="bom-partitions" className="text-sm font-semibold text-text-dark block mb-1.5">
                Partition Layout
              </label>
              <select
                id="bom-partitions"
                value={partitions}
                onChange={(e) => setPartitions(e.target.value as PartitionType)}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              >
                <option value="open">Open Plan Floor</option>
                <option value="mixed">Mixed Glass &amp; Drywall</option>
                <option value="concrete">Concrete Cabins</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="bom-cctv" className="text-sm font-semibold text-text-dark block mb-1.5">
                IP CCTV Cameras (Optional)
              </label>
              <input
                id="bom-cctv"
                type="number"
                min={0}
                max={64}
                value={cctvCameras}
                onChange={(e) => setCctvCameras(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>

            <div>
              <label htmlFor="bom-phones" className="text-sm font-semibold text-text-dark block mb-1.5">
                IP Desk Phones (Optional)
              </label>
              <input
                id="bom-phones"
                type="number"
                min={0}
                max={150}
                value={ipPhones}
                onChange={(e) => setIpPhones(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <fieldset className="flex flex-col">
              <legend className="text-sm font-semibold text-text-dark mb-1.5">Internet Redundancy</legend>
              <div className="grid grid-cols-2 gap-2 flex-1">
                <button
                  type="button"
                  onClick={() => setIspSetup("single")}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    ispSetup === "single"
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  Single ISP
                </button>
                <button
                  type="button"
                  onClick={() => setIspSetup("dual")}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    ispSetup === "dual"
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  Dual-ISP Failover
                </button>
              </div>
            </fieldset>

            <fieldset className="flex flex-col">
              <legend className="text-sm font-semibold text-text-dark mb-1.5">Cabling Grade</legend>
              <div className="grid grid-cols-2 gap-2 flex-1">
                <button
                  type="button"
                  onClick={() => setCablingGrade("cat6")}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    cablingGrade === "cat6"
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  Cat6 Copper
                </button>
                <button
                  type="button"
                  onClick={() => setCablingGrade("cat6a")}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    cablingGrade === "cat6a"
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  Cat6A 10G
                </button>
              </div>
            </fieldset>
          </div>
        </div>

        {/* Spec Sheet Output */}
        <div className="lg:col-span-6 bg-warm-bg1/60 rounded-2xl border border-primary/10 p-5 md:p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-lg text-primary mb-4">
              Draft Hardware Spec Sheet
            </h4>
            <dl className="space-y-3 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Floors Covered</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">
                  {bom.safeFloors} floor{bom.safeFloors > 1 ? "s" : ""}
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Cable Drops &amp; Boxes</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">
                  {bom.totalDrops} drops (~{bom.cableBoxes}x 305m boxes, {cablingGrade.toUpperCase()})
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Wi-Fi 6 Access Points</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">
                  {bom.apCount} ceiling-mounted PoE+ units
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Managed Switching</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{bom.switchSummary}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Patch Panels</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{bom.patchPanels}x 24-port panel(s)</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Firewall / UTM</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{bom.firewallClass}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Rack Layout</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{bom.rackSize}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Rack UPS Sizing</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{bom.upsSizing}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">CCTV / NVR</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{bom.nvrNote}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Typical Timeline</dt>
                <dd className="font-semibold text-primary sm:text-right min-w-0 break-words">{bom.timeline}</dd>
              </div>
            </dl>
            <p className="text-xs text-text-dark/65 mt-4 leading-relaxed">
              This draft sizes hardware quantities with a 15% drop buffer. Final cable lengths, Fluke testing scope, and GST pricing are confirmed after a floor-plan review or site visit from our Fort, Mumbai team.
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleCopy}
                className="w-full gap-2 bg-white"
              >
                {copied ? <Check className="w-4 h-4 text-success shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
                {copied ? "Copied Spec Sheet" : "Copy Spec Sheet"}
              </Button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("bom_estimator_used", {
                    action: "whatsapp",
                    seats: bom.safeSeats,
                    floors: bom.safeFloors,
                    cabling_grade: cablingGrade,
                    ap_count: bom.apCount,
                    switch_count: bom.switchCount,
                  })
                }
                className={buttonClasses({ variant: "whatsapp", size: "sm", className: "w-full gap-2" })}
              >
                Send on WhatsApp
              </a>
            </div>
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("bom_estimator_used", {
                  action: "contact",
                  seats: bom.safeSeats,
                  floors: bom.safeFloors,
                  cabling_grade: cablingGrade,
                  ap_count: bom.apCount,
                  switch_count: bom.switchCount,
                })
              }
              className={buttonClasses({ variant: "primary", size: "sm", className: "w-full gap-1.5" })}
            >
              <span>Request GST Quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

