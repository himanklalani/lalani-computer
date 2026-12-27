"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCookieConsent } from "@/components/providers/CookieConsentProvider";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export function GTMScript() {
  const { consent } = useCookieConsent();
  const pathname = usePathname();
  const isAdminRoute = Boolean(pathname?.startsWith("/admin"));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Push consent update to dataLayer whenever it changes
  useEffect(() => {
    if (!mounted || !GTM_ID || isAdminRoute) return;
    
    window.dataLayer = window.dataLayer || [];
    const gtag = function(...args: unknown[]){ window.dataLayer.push(arguments as unknown as Record<string, unknown>); };

    if (consent.given) {
      gtag("consent", "update", {
        analytics_storage: consent.analytics ? "granted" : "denied",
        ad_storage: consent.marketing ? "granted" : "denied",
        ad_user_data: consent.marketing ? "granted" : "denied",
        ad_personalization: consent.marketing ? "granted" : "denied",
      });
    }
  }, [consent, mounted, isAdminRoute]);

  if (!GTM_ID || isAdminRoute) return null;

  return (
    <>
      {/* Default Consent State (Runs before GTM loads) */}
      <Script
        id="gtm-consent-default"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function () {
              if (window.location.pathname.indexOf('/admin') === 0) return;
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = gtag;

              // Set default consent to denied (Consent Mode V2 standard)
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'wait_for_update': 500
              });

              // Initialize GTM
              window.dataLayer.push({
                'gtm.start': new Date().getTime(),
                event: 'gtm.js'
              });
            })();
          `,
        }}
      />

      {/* GTM Script — ALWAYS LOADED to capture cookieless pings */}
      <Script
        id="gtm-loader"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />

      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
