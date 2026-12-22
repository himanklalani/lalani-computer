export type EnquiryTypeKey =
  | "Product Enquiry"
  | "Bulk / Business Order"
  | "Repair & Troubleshooting"
  | "CCTV & Networking Installation"
  | "Printer Services"
  | "Other";

export interface Step3Config {
  title: string;
  subtitle: string;
  presets: readonly string[];
  placeholder: string;
}

export interface FlowConfig {
  step2Title: string;
  step2Subtitle: string;
  step2Options: readonly string[];
  defaultStep3: Step3Config;
  step4Title: string;
  step4Subtitle: string;
  step4Placeholder: string;
}

export const ENQUIRY_TYPES: readonly EnquiryTypeKey[] = [
  "Product Enquiry",
  "Bulk / Business Order",
  "Repair & Troubleshooting",
  "CCTV & Networking Installation",
  "Printer Services",
  "Other",
];

export const TIMELINE_OPTIONS = [
  "Immediately (<24 hours)",
  "Within 2-3 days",
  "Within a week",
  "Just exploring",
] as const;

export const FLOW_BY_TYPE: Record<EnquiryTypeKey, FlowConfig> = {
  "Product Enquiry": {
    step2Title: "What product are you looking for?",
    step2Subtitle: "Select a category to continue.",
    step2Options: [
      "Laptops",
      "Desktop Computers & Custom PCs",
      "Servers & Storage (SAN/NAS)",
      "Printers & Scanners",
      "Monitors",
      "Networking Equipment",
      "CCTV Cameras",
      "UPS & Power Backup",
      "RAM / SSD / Storage",
      "Computer Accessories",
      "Software & Licensing",
      "Other",
    ],
    defaultStep3: {
      title: "How many units do you need?",
      subtitle: "Optional. Works for single retail buys or multi-unit orders.",
      presets: ["1 (Retail / Personal)", "2 - 5 units", "6 - 20 units", "21 - 50 units", "50+ units"],
      placeholder: "e.g. 1 unit, 5 units",
    },
    step4Title: "Share your specifications",
    step4Subtitle: "Record a quick voice note, attach a PO/Excel file, or type below.",
    step4Placeholder: "Optional: preferred brand, processor/RAM, or budget...",
  },
  "Bulk / Business Order": {
    step2Title: "What does your business need?",
    step2Subtitle: "Select the primary corporate requirement.",
    step2Options: [
      "Corporate Laptop & Desktop Fleets",
      "Turnkey New Office IT Setup",
      "Enterprise Servers & Storage",
      "Custom Workstations (CAD / AI)",
      "Enterprise Networking & Wi-Fi",
      "Printers & Boardroom AV",
      "Enterprise Software Licensing",
      "IT Asset Buyback / Liquidation",
      "Other",
    ],
    defaultStep3: {
      title: "Order or fleet scale",
      subtitle: "Optional. Approximate number of units, seats, or systems.",
      presets: ["5 - 15 units", "16 - 50 units", "51 - 150 units", "151 - 500 units", "500+ units"],
      placeholder: "e.g. 50 laptops, 30 seats",
    },
    step4Title: "Share deployment specifications",
    step4Subtitle: "Record a voice note, attach your BOM/PO, or type below.",
    step4Placeholder: "Optional: specs, branch locations, or deployment timeline...",
  },
  "Repair & Troubleshooting": {
    step2Title: "What needs repair or upgrade?",
    step2Subtitle: "Select the type of hardware service required.",
    step2Options: [
      "Screen, Battery & Hinge Repair",
      "Motherboard / Chip-Level Repair",
      "Liquid Damage & Body Repair",
      "SSD / RAM Speed Upgrade",
      "Desktop & Workstation Repair",
      "Enterprise Server & RAID Support",
      "Network Switch & Firewall Repair",
      "Data Recovery",
      "Other",
    ],
    defaultStep3: {
      title: "How many devices need service?",
      subtitle: "Optional. Single personal device or multi-device corporate fleet.",
      presets: ["1 device (Personal)", "2 - 5 devices", "6 - 15 devices", "16 - 50 devices", "50+ fleet"],
      placeholder: "e.g. 1 laptop, 10 office desktops",
    },
    step4Title: "Tell us about the issue",
    step4Subtitle: "Record a voice note describing the problem, or attach/type details below.",
    step4Placeholder: "Optional: brand/model, symptoms, and Mumbai area for pickup...",
  },
  "CCTV & Networking Installation": {
    step2Title: "Select surveillance or network service",
    step2Subtitle: "Choose the installation or setup you need.",
    step2Options: [
      "IP CCTV Camera Installation",
      "NVR / DVR Storage & Monitoring",
      "Biometric & RFID Access Control",
      "Video Door Phones & Intercoms",
      "Office Wi-Fi & Access Points",
      "Structured Cat6 / Fiber Cabling",
      "Managed Switches & Routing",
      "Hardware Firewall (Fortinet / Sophos)",
      "Complete Security & Network Setup",
      "Other",
    ],
    defaultStep3: {
      title: "Installation scale",
      subtitle: "Optional. Select approximate cameras, points, or site size.",
      presets: ["1 - 2 (Home / Shop)", "3 - 8", "9 - 24", "25 - 64", "64+ / Campus"],
      placeholder: "e.g. 4 cameras, 12 LAN points",
    },
    step4Title: "Share site & setup details",
    step4Subtitle: "Record a voice note, attach site plans/BOQ, or type below.",
    step4Placeholder: "Optional: office/home size, retention days, or site survey request...",
  },
  "Printer Services": {
    step2Title: "What printer service do you need?",
    step2Subtitle: "Select the option that matches your requirement.",
    step2Options: [
      "New Laser Printer / MFD",
      "Printer Repair & Troubleshooting",
      "Annual Maintenance Contract (AMC)",
      "Toner, Drum & Consumables",
      "Shared Network Printer Setup",
      "Managed Print Services (MPS)",
      "Other",
    ],
    defaultStep3: {
      title: "Number of printers",
      subtitle: "Optional. Single home/office printer or multi-printer fleet.",
      presets: ["1 printer (Retail / Home)", "2 - 5 printers", "6 - 15 printers", "16 - 30 printers", "30+ fleet"],
      placeholder: "e.g. 1 HP printer, 4 office MFDs",
    },
    step4Title: "Share printer model or issue",
    step4Subtitle: "Record a voice note with model/symptoms, or attach/type below.",
    step4Placeholder: "Optional: HP/Canon/Epson model, error details, or monthly volume...",
  },
  Other: {
    step2Title: "What service are you looking for?",
    step2Subtitle: "Select an area so our specialist can assist you.",
    step2Options: [
      "Annual Maintenance Contract (AMC)",
      "Server Colocation & Data Center",
      "Corporate IT Asset Buyback",
      "Boardroom AV & Conferencing",
      "EPABX & IP-PBX Telecom",
      "IT Audit & Consulting",
      "Custom / Other Requirement",
    ],
    defaultStep3: {
      title: "Scale or quantity",
      subtitle: "Optional. Single unit, small team, or enterprise scale.",
      presets: ["Single / Retail", "2 - 10", "11 - 50", "51 - 200", "200+"],
      placeholder: "e.g. 40 seats AMC, 2 meeting rooms",
    },
    step4Title: "Tell us more about your requirement",
    step4Subtitle: "Record a voice note, attach a PO/Excel file, or type below.",
    step4Placeholder: "Optional: describe what you need help with or location...",
  },
};

export const STEP3_BY_CATEGORY: Record<string, Step3Config> = {
  Laptops: {
    title: "How many laptops do you need?",
    subtitle: "Optional. Choose single retail purchase or bulk quantity.",
    presets: ["1 laptop (Retail)", "2 - 5 laptops", "6 - 20 laptops", "21 - 50 laptops", "50+ bulk"],
    placeholder: "e.g. 1 ThinkPad, 15 Latitudes",
  },
  "Desktop Computers & Custom PCs": {
    title: "How many desktops / PCs do you need?",
    subtitle: "Optional. Single personal/custom build or multiple systems.",
    presets: ["1 PC (Retail / Custom)", "2 - 5 PCs", "6 - 20 PCs", "21 - 50 PCs", "50+ bulk"],
    placeholder: "e.g. 1 editing PC, 10 office desktops",
  },
  "Servers & Storage (SAN/NAS)": {
    title: "How many servers or storage units?",
    subtitle: "Optional. Single tower/rack server or multi-node cluster.",
    presets: ["1 server / NAS", "2 - 4 servers", "5 - 10 servers", "10+ / Rack scale"],
    placeholder: "e.g. 1 PowerEdge rack server, 2 NAS units",
  },
  "Printers & Scanners": {
    title: "How many printers or scanners?",
    subtitle: "Optional. Single home/office unit or multi-floor deployment.",
    presets: ["1 unit (Retail / Home)", "2 - 5 units", "6 - 15 units", "15+ units"],
    placeholder: "e.g. 1 home tank printer, 4 office MFDs",
  },
  Monitors: {
    title: "How many monitors do you need?",
    subtitle: "Optional. Single desk display or dual-screen rollout.",
    presets: ["1 monitor (Retail)", "2 - 5 monitors", "6 - 25 monitors", "26 - 100 monitors", "100+ bulk"],
    placeholder: "e.g. 1 27-inch IPS, 20 office monitors",
  },
  "Networking Equipment": {
    title: "How many routers, switches, or APs?",
    subtitle: "Optional. Single device or multi-switch network setup.",
    presets: ["1 device (Retail)", "2 - 5 devices", "6 - 15 devices", "15+ enterprise"],
    placeholder: "e.g. 1 Wi-Fi router, 4 PoE switches",
  },
  "CCTV Cameras": {
    title: "How many CCTV cameras do you need?",
    subtitle: "Optional. Home/shop kit or multi-zone surveillance.",
    presets: ["1 - 2 cameras (Home / Shop)", "3 - 8 cameras", "9 - 24 cameras", "25 - 64 cameras", "64+ cameras"],
    placeholder: "e.g. 2 home Wi-Fi cameras, 16 IP cameras",
  },
  "UPS & Power Backup": {
    title: "How many UPS units or capacity?",
    subtitle: "Optional. Single desktop UPS or online server rack UPS.",
    presets: ["1 UPS (Home / PC)", "2 - 5 UPS", "6 - 20 UPS", "Online 5kVA - 20kVA+"],
    placeholder: "e.g. 1 600VA UPS, 2 10kVA online UPS",
  },
  "RAM / SSD / Storage": {
    title: "How many drives or memory modules?",
    subtitle: "Optional. Single upgrade part or batch procurement.",
    presets: ["1 unit (Retail)", "2 - 5 units", "6 - 25 units", "26 - 100 units", "100+ bulk"],
    placeholder: "e.g. 1 1TB NVMe SSD, 20x 16GB RAM sticks",
  },
  "Computer Accessories": {
    title: "How many accessories / peripherals?",
    subtitle: "Optional. Single item or team kit.",
    presets: ["1 item (Retail)", "2 - 10 items", "11 - 50 items", "50+ bulk"],
    placeholder: "e.g. 1 docking station, 25 wireless combos",
  },
  "Software & Licensing": {
    title: "How many software licenses / users?",
    subtitle: "Optional. Single personal license or volume licensing.",
    presets: ["1 license (Personal)", "2 - 5 licenses", "6 - 25 users", "26 - 100 users", "100+ enterprise"],
    placeholder: "e.g. 1 Windows Pro key, 35 M365 seats",
  },
  "Corporate Laptop & Desktop Fleets": {
    title: "How many systems in your fleet?",
    subtitle: "Optional. Approximate number of laptops or desktops.",
    presets: ["5 - 15 units", "16 - 50 units", "51 - 150 units", "151 - 500 units", "500+ units"],
    placeholder: "e.g. 40 laptops, 20 desktops",
  },
  "Turnkey New Office IT Setup": {
    title: "How many employee seats / workstations?",
    subtitle: "Optional. Helps size laptops, networking, and power.",
    presets: ["5 - 15 seats", "16 - 40 seats", "41 - 100 seats", "101 - 300 seats", "300+ seats"],
    placeholder: "e.g. 45 seats + 1 server room",
  },
  "Enterprise Servers & Storage": {
    title: "How many servers or storage arrays?",
    subtitle: "Optional. Single rack server or multi-node data center build.",
    presets: ["1 server", "2 - 4 servers", "5 - 12 servers", "12+ / Full rack"],
    placeholder: "e.g. 2 Dell PowerEdge + 1 SAN",
  },
  "Custom Workstations (CAD / AI)": {
    title: "How many custom workstations?",
    subtitle: "Optional. Single studio rig or multi-seat engineering lab.",
    presets: ["1 workstation", "2 - 5 workstations", "6 - 15 workstations", "15+ studio"],
    placeholder: "e.g. 3 RTX workstations for 3D rendering",
  },
  "Enterprise Networking & Wi-Fi": {
    title: "How many users or access points?",
    subtitle: "Optional. Approximate user count, APs, or switches.",
    presets: ["Up to 25 users", "26 - 75 users", "76 - 200 users", "200+ / Multi-floor"],
    placeholder: "e.g. 12 Wi-Fi 6 APs, 4 PoE switches",
  },
  "Printers & Boardroom AV": {
    title: "How many printers or conference rooms?",
    subtitle: "Optional. Approximate devices or meeting rooms.",
    presets: ["1 printer / 1 room", "2 - 4 units / rooms", "5 - 10 units / rooms", "10+ campus"],
    placeholder: "e.g. 3 MFDs + 2 boardroom VC kits",
  },
  "Enterprise Software Licensing": {
    title: "How many user licenses / endpoints?",
    subtitle: "Optional. Approximate seat count for OS, M365, or security.",
    presets: ["5 - 20 users", "21 - 50 users", "51 - 200 users", "200+ enterprise"],
    placeholder: "e.g. 80 Microsoft 365 + endpoint security",
  },
  "IT Asset Buyback / Liquidation": {
    title: "How many retired assets for buyback?",
    subtitle: "Optional. Approximate laptops, desktops, servers, or UPS units.",
    presets: ["10 - 25 assets", "26 - 75 assets", "76 - 200 assets", "200 - 500 assets", "500+ assets"],
    placeholder: "e.g. 60 laptops, 4 rack servers",
  },
  "Screen, Battery & Hinge Repair": {
    title: "How many devices need repair?",
    subtitle: "Optional. Single personal laptop or office batch.",
    presets: ["1 device (Personal)", "2 - 5 devices", "6 - 15 devices", "15+ fleet"],
    placeholder: "e.g. 1 laptop screen, 5 office batteries",
  },
  "Motherboard / Chip-Level Repair": {
    title: "How many boards / devices?",
    subtitle: "Optional. Single motherboard or multiple systems.",
    presets: ["1 device (Personal)", "2 - 5 devices", "6 - 15 devices", "15+ batch"],
    placeholder: "e.g. 1 MacBook / laptop motherboard",
  },
  "Liquid Damage & Body Repair": {
    title: "How many damaged devices?",
    subtitle: "Optional. Single spill/fall case or multiple units.",
    presets: ["1 device (Personal)", "2 - 5 devices", "6+ devices"],
    placeholder: "e.g. 1 coffee-spilled laptop",
  },
  "SSD / RAM Speed Upgrade": {
    title: "How many machines to upgrade?",
    subtitle: "Optional. Single personal upgrade or office fleet speed boost.",
    presets: ["1 machine (Personal)", "2 - 5 machines", "6 - 20 machines", "20+ fleet"],
    placeholder: "e.g. 1 laptop SSD upgrade, 12 office PCs",
  },
  "Desktop & Workstation Repair": {
    title: "How many desktops / workstations?",
    subtitle: "Optional. Single PC or studio/office systems.",
    presets: ["1 PC (Personal)", "2 - 5 PCs", "6 - 15 PCs", "15+ fleet"],
    placeholder: "e.g. 1 custom PC PSU issue",
  },
  "Enterprise Server & RAID Support": {
    title: "How many servers need support?",
    subtitle: "Optional. Single server outage or multi-server cage.",
    presets: ["1 server", "2 - 4 servers", "5+ servers"],
    placeholder: "e.g. 1 Dell PowerEdge RAID rebuild",
  },
  "Network Switch & Firewall Repair": {
    title: "How many network devices?",
    subtitle: "Optional. Single switch/firewall or rack hardware.",
    presets: ["1 unit", "2 - 4 units", "5+ units"],
    placeholder: "e.g. 1 Cisco 48-port PoE switch",
  },
  "Data Recovery": {
    title: "How many drives or devices?",
    subtitle: "Optional. Single HDD/SSD or RAID array.",
    presets: ["1 drive / laptop", "2 - 4 drives", "NAS / Server RAID"],
    placeholder: "e.g. 1 external 2TB HDD, 4-bay NAS",
  },
  "IP CCTV Camera Installation": {
    title: "How many CCTV cameras to install?",
    subtitle: "Optional. Home/shop setup or multi-floor surveillance.",
    presets: ["1 - 2 cameras (Home / Shop)", "3 - 8 cameras", "9 - 24 cameras", "25 - 64 cameras", "64+ campus"],
    placeholder: "e.g. 4 shop cameras, 20 office IP cameras",
  },
  "NVR / DVR Storage & Monitoring": {
    title: "How many channels / cameras?",
    subtitle: "Optional. Helps size NVR/DVR and surveillance HDD storage.",
    presets: ["4-channel (Home / Shop)", "8-channel", "16-channel", "32-channel", "64+ / Control room"],
    placeholder: "e.g. 16-ch NVR with 90-day retention",
  },
  "Biometric & RFID Access Control": {
    title: "How many doors or entry points?",
    subtitle: "Optional. Single entrance or multi-door office access.",
    presets: ["1 door / unit", "2 - 4 doors", "5 - 15 doors", "15+ doors"],
    placeholder: "e.g. 1 main door biometric + attendance",
  },
  "Video Door Phones & Intercoms": {
    title: "How many units / stations?",
    subtitle: "Optional. Single home/office door or multi-desk intercom.",
    presets: ["1 unit (Home / Office)", "2 - 5 units", "6 - 20 units", "20+ building"],
    placeholder: "e.g. 1 video door phone, 10 intercoms",
  },
  "Office Wi-Fi & Access Points": {
    title: "How many access points or sq ft?",
    subtitle: "Optional. Small studio/home office or multi-floor coverage.",
    presets: ["1 - 2 APs (Small Office)", "3 - 8 APs", "9 - 25 APs", "25+ / Multi-floor"],
    placeholder: "e.g. 1 AP for 1000 sq ft, 8 APs",
  },
  "Structured Cat6 / Fiber Cabling": {
    title: "How many LAN / fiber points?",
    subtitle: "Optional. Approximate desk drops, cameras, or racks.",
    presets: ["1 - 10 points", "11 - 30 points", "31 - 100 points", "100+ points"],
    placeholder: "e.g. 24 Cat6 drops + patch panel",
  },
  "Managed Switches & Routing": {
    title: "How many switches or ports needed?",
    subtitle: "Optional. Single PoE switch or core/edge switching.",
    presets: ["1 switch", "2 - 4 switches", "5 - 10 switches", "10+ enterprise"],
    placeholder: "e.g. 2x 24-port PoE+ switches",
  },
  "Hardware Firewall (Fortinet / Sophos)": {
    title: "How many offices or firewalls?",
    subtitle: "Optional. Single office perimeter or multi-branch VPN.",
    presets: ["1 firewall (Single office)", "2 firewalls (HA pair)", "3 - 5 branch sites", "5+ sites"],
    placeholder: "e.g. 1 Fortinet firewall for 50 users",
  },
  "Complete Security & Network Setup": {
    title: "Approximate site size or users?",
    subtitle: "Optional. Combined CCTV, access control, and Wi-Fi/LAN.",
    presets: ["Small (1 - 15 users)", "Medium (16 - 50 users)", "Large (51 - 150 users)", "150+ / Campus"],
    placeholder: "e.g. 40-seat office + 12 CCTV cameras",
  },
  "New Laser Printer / MFD": {
    title: "How many printers do you need?",
    subtitle: "Optional. Single home/office printer or department MFDs.",
    presets: ["1 printer (Retail / Home)", "2 - 4 printers", "5 - 15 printers", "15+ bulk"],
    placeholder: "e.g. 1 Wi-Fi tank printer, 3 office MFDs",
  },
  "Printer Repair & Troubleshooting": {
    title: "How many printers need repair?",
    subtitle: "Optional. Single printer or multiple office machines.",
    presets: ["1 printer (Personal / Office)", "2 - 4 printers", "5+ printers"],
    placeholder: "e.g. 1 HP LaserJet paper jam",
  },
  "Annual Maintenance Contract (AMC)": {
    title: "How many systems or printers under AMC?",
    subtitle: "Optional. Approximate devices/seats to cover.",
    presets: ["5 - 15 units", "16 - 50 units", "51 - 150 units", "150+ units"],
    placeholder: "e.g. 30 laptops + 4 printers",
  },
  "Toner, Drum & Consumables": {
    title: "How many cartridges / consumables?",
    subtitle: "Optional. Single replacement or recurring supply.",
    presets: ["1 - 2 cartridges (Retail)", "3 - 10 cartridges", "11 - 30 cartridges", "Monthly bulk"],
    placeholder: "e.g. 2 HP 88A toners",
  },
  "Shared Network Printer Setup": {
    title: "How many printers / workstations?",
    subtitle: "Optional. Printers to configure across your LAN/Wi-Fi.",
    presets: ["1 printer", "2 - 5 printers", "6+ printers"],
    placeholder: "e.g. 2 shared MFDs for 25 users",
  },
  "Managed Print Services (MPS)": {
    title: "How many printers / monthly volume?",
    subtitle: "Optional. Fleet count or approximate monthly pages.",
    presets: ["2 - 5 MFDs", "6 - 15 MFDs", "15+ MFDs"],
    placeholder: "e.g. 5 MFDs, ~20,000 pages/month",
  },
  "Server Colocation & Data Center": {
    title: "How much rack space do you need?",
    subtitle: "Optional. Single server U-space or full rack cage.",
    presets: ["1U - 4U (Single server)", "Quarter / Half Rack", "Full 42U Rack", "Multi-Rack"],
    placeholder: "e.g. 2U server colocation in Mumbai",
  },
  "Corporate IT Asset Buyback": {
    title: "How many assets are you retiring?",
    subtitle: "Optional. Approximate laptops, servers, switches, or UPS.",
    presets: ["5 - 20 assets", "21 - 75 assets", "76 - 250 assets", "250+ assets"],
    placeholder: "e.g. 45 laptops, 3 servers",
  },
  "Boardroom AV & Conferencing": {
    title: "How many meeting / boardrooms?",
    subtitle: "Optional. Single conference room or multi-room setup.",
    presets: ["1 room", "2 - 4 rooms", "5 - 10 rooms", "10+ rooms"],
    placeholder: "e.g. 1 12-seater boardroom with Teams",
  },
  "EPABX & IP-PBX Telecom": {
    title: "How many extensions / desk phones?",
    subtitle: "Optional. Approximate lines or BPO headsets.",
    presets: ["Up to 10 extensions", "11 - 30 extensions", "31 - 100 extensions", "100+ seats"],
    placeholder: "e.g. 25 IP desk phones + IVR",
  },
  "IT Audit & Consulting": {
    title: "Organization / office size?",
    subtitle: "Optional. Approximate users, endpoints, or branches.",
    presets: ["1 - 20 users", "21 - 75 users", "76 - 250 users", "250+ / Multi-site"],
    placeholder: "e.g. 60-seat office network audit",
  },
};

