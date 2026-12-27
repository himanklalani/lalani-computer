import { MetadataRoute } from 'next'

const BASE = process.env.NODE_ENV === 'production'
  ? 'https://www.lalanicomputers.com'
  : (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lalanicomputers.com')

const lastMod = new Date('2025-05-01')
const updatedDec2026 = new Date('2026-12-26')
const updatedDec27 = new Date('2026-12-27')

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Core pages
    {
      url: BASE,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${BASE}/contact`,
      lastModified: updatedDec2026,
      changeFrequency: 'yearly',
      priority: 0.9,
    },
    {
      url: `${BASE}/products`,
      lastModified: lastMod,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/solutions`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/clients`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE}/about`,
      lastModified: updatedDec2026,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${BASE}/locations`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/locations/fort-south-mumbai`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/locations/bkc-lower-parel`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/locations/andheri-powai`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/locations/thane-navi-mumbai`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },

    // Product category pages
    {
      url: `${BASE}/products/computing`,
      lastModified: updatedDec27,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/products/servers`,
      lastModified: updatedDec2026,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${BASE}/products/networking-security`,
      lastModified: updatedDec2026,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${BASE}/products/office-electronics`,
      lastModified: updatedDec27,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${BASE}/products/office-electronics/boardroom-video-conferencing-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/products/software`,
      lastModified: lastMod,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${BASE}/products/peripherals-power`,
      lastModified: updatedDec27,
      changeFrequency: 'weekly',
      priority: 0.8,
    },

    // Turnkey Solutions pages
    {
      url: `${BASE}/solutions/office-setup`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/networking-wifi`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/surveillance-security`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE}/solutions/data-center`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE}/solutions/amc-support`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.85,
    },

    // Dedicated Repair & Maintenance Platform
    {
      url: `${BASE}/repair`,
      lastModified: updatedDec27,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE}/repair/laptop-desktop-repairs`,
      lastModified: updatedDec2026,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/repair/motherboard-component-repair`,
      lastModified: updatedDec2026,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/repair/servers`,
      lastModified: updatedDec2026,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/repair/networking-infrastructure`,
      lastModified: updatedDec2026,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/repair/dell-laptop-repair-mumbai`,
      lastModified: updatedDec27,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/repair/hp-laptop-repair-mumbai`,
      lastModified: updatedDec27,
      changeFrequency: 'weekly',
      priority: 0.82,
    },
    {
      url: `${BASE}/repair/lenovo-thinkpad-repair-mumbai`,
      lastModified: updatedDec27,
      changeFrequency: 'weekly',
      priority: 0.82,
    },
    {
      url: `${BASE}/repair/macbook-repair-mumbai`,
      lastModified: updatedDec27,
      changeFrequency: 'weekly',
      priority: 0.82,
    },
    {
      url: `${BASE}/repair/repair-warranty-and-sla-policy`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    // Dedicated IT Asset Disposition (ITAD) & Buyback Platform (untouched)
    {
      url: `${BASE}/buyback`,
      lastModified: lastMod,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE}/buyback/corporate-it-fleets`,
      lastModified: lastMod,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${BASE}/buyback/enterprise-servers-storage`,
      lastModified: lastMod,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${BASE}/buyback/networking-switches-infrastructure`,
      lastModified: lastMod,
      changeFrequency: 'weekly',
      priority: 0.75,
    },

    // Industry expertise pages
    {
      url: `${BASE}/clients/industries/bfsi`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/clients/industries/healthcare`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/clients/industries/infrastructure`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/clients/industries/manufacturing`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/clients/industries/bpo-kpo`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/clients/industries/education`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },

    // Nested Landing Pages
    {
      url: `${BASE}/products/computing/best-laptops-under-50000`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/products/computing/best-laptops-under-60000`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/products/computing/best-laptops-under-75000`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/products/computing/laptop-buying-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/products/computing/business-laptop-warranty-comparison-india`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/products/computing/commercial-vs-consumer-laptops`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/solutions/custom-pc-builds`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/solutions/custom-pc-builds/cad-3d-rendering-workstations`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/solutions/custom-pc-builds/ai-ml-gpu-workstations`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/solutions/custom-pc-builds/trading-desk-pcs`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/solutions/custom-pc-builds/video-editing-workstations`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },

    // B2B Content Assets
    {
      url: `${BASE}/solutions/office-setup/startup-checklist-2026`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/office-setup/mumbai-office-it-readiness-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/products/computing/leasing-vs-buying-corporate-laptops`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/data-center/sme-server-room-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/custom-pc-builds/hardware-buying-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/amc-support/amc-checklist`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/enterprise-servers-mumbai/server-buying-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/office-network-setup-india/networking-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/office-network-setup-india/cat6-vs-cat6a-vs-fiber`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },
    {
      url: `${BASE}/solutions/storage-server-supplier-mumbai/storage-buying-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/surveillance-security/cctv-buying-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/solutions/networking-wifi/wifi-setup-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    // Solution landing pages
    {
      url: `${BASE}/solutions/enterprise-servers-mumbai`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.78,
    },
    {
      url: `${BASE}/solutions/office-network-setup-india`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE}/solutions/storage-server-supplier-mumbai`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE}/solutions/server-colocation-mumbai`,
      lastModified: lastMod,
      changeFrequency: 'monthly',
      priority: 0.72,
    },
    {
      url: `${BASE}/solutions/it-asset-buyback`,
      lastModified: updatedDec2026,
      changeFrequency: 'monthly',
      priority: 0.72,
    },
    {
      url: `${BASE}/solutions/repairs/repair-vs-replace-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.82,
    },

    // Product sub-pages
    {
      url: `${BASE}/products/peripherals-power/workstation-buying-guide`,
      lastModified: updatedDec27,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
  ]
}
