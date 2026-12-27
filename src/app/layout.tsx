import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoaderOverlay from "@/components/layout/LoaderOverlay";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { PageTransition } from "@/components/ui/PageTransition";
import { FloatingContactButtons } from "@/components/ui/FloatingContactButtons";
import { CookieConsentProvider } from "@/components/providers/CookieConsentProvider";
import { CookieConsentBanner } from "@/components/ui/CookieConsentBanner";
import { GTMScript } from "@/components/analytics/GTMScript";
import { LeadAttributionTracker } from "@/components/analytics/LeadAttributionTracker";
import { StickyConversionBar } from "@/components/conversion/StickyConversionBar";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lalanicomputers.com'),
  title: {
    default: "Lalani Computers | Corporate IT Hardware & Turnkey Solutions Mumbai",
    template: "%s",  // Pages already include "| Lalani Computers" to avoid double-branding
  },
  description: "Mumbai's trusted partner for enterprise IT hardware, peripherals, turnkey office setups, and AMC services. Over 30 years of excellence.",
  keywords: ["IT Hardware", "Corporate IT", "Laptops", "Servers", "Networking", "Mumbai IT supplier", "Turnkey IT Solutions"],
  authors: [{ name: "Lalani Computers" }],
  creator: "Lalani Computers",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Lalani Computers",
    url: "https://www.lalanicomputers.com",
    title: "Lalani Computers | Corporate IT Hardware & Turnkey Solutions",
    description: "Mumbai's trusted partner for enterprise IT hardware, peripherals, turnkey office setups, and AMC services.",
    images: [
      {
        url: "https://www.lalanicomputers.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Lalani Computers, Enterprise IT Hardware & Solutions Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lalani Computers | Corporate IT Hardware",
    description: "Mumbai's trusted partner for enterprise IT hardware, peripherals, and turnkey office setups.",
    images: ["https://www.lalanicomputers.com/logo.png"],
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${syne.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.lalanicomputers.com/#organization",
                  "name": "Lalani Computers",
                  "alternateName": "Lalani Computers Fort Mumbai",
                  "description": "Lalani Computers, headquartered in Fort, Mumbai for over 30 years, supplies new enterprise IT hardware, office networking, server colocation, custom workstations, doorstep hardware repairs, and corporate AMC across Mumbai, Thane, and India.",
                  "url": "https://www.lalanicomputers.com",
                  "logo": "https://www.lalanicomputers.com/logo.png",
                  "sameAs": [
                    "https://www.linkedin.com/in/vikrant-lalani-821b5b6",
                    "https://www.instagram.com/lalanicomputers?igsh=MmZka3I4MGRkcWRr",
                    "https://maps.app.goo.gl/gfr5SrUZUbKmEZQ2A"
                  ],
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+91-93233-32850",
                    "contactType": "sales",
                    "areaServed": "IN"
                  }
                },
                {
                  "@type": "LocalBusiness",
                  "@id": "https://www.lalanicomputers.com/#localbusiness",
                  "name": "Lalani Computers",
                  "image": "https://www.lalanicomputers.com/logo.png",
                  "telephone": "+91-93233-32850",
                  "url": "https://www.lalanicomputers.com",
                  "priceRange": "₹₹₹",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "59, Janmabhoomi Marg, Janmabhoomi Bhavan, Kala Ghoda, Fort",
                    "addressLocality": "Mumbai",
                    "addressRegion": "Maharashtra",
                    "postalCode": "400001",
                    "addressCountry": "IN"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 18.9334801,
                    "longitude": 72.833117
                  },
                  "areaServed": ["Mumbai", "Navi Mumbai", "Thane", "India"],
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                    "opens": "10:00",
                    "closes": "19:00"
                  },
                  "sameAs": [
                    "https://www.linkedin.com/in/vikrant-lalani-821b5b6",
                    "https://www.instagram.com/lalanicomputers?igsh=MmZka3I4MGRkcWRr",
                    "https://maps.app.goo.gl/gfr5SrUZUbKmEZQ2A"
                  ],
                  "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "IT Hardware and Turnkey Solutions",
                    "itemListElement": [
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Enterprise Servers and Storage Solutions",
                          "url": "https://www.lalanicomputers.com/solutions/enterprise-servers-mumbai"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Office Network Setup",
                          "url": "https://www.lalanicomputers.com/solutions/office-network-setup-india"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Enterprise Storage Server Supply and Colocation",
                          "url": "https://www.lalanicomputers.com/solutions/storage-server-supplier-mumbai"
                        }
                      }
                    ]
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col relative overflow-x-clip">
        <CookieConsentProvider>
          <GTMScript />
          <LeadAttributionTracker />
          <CookieConsentBanner />
          <PageTransition />
          <ScrollProgressBar />
          <FloatingContactButtons />
          <StickyConversionBar />
          <LoaderOverlay />
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-primary focus:text-beige">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="scroll-mt-24 flex-grow flex flex-col pt-20 md:pt-24">
            {children}
          </main>
          <Footer />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
