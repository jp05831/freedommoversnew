"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { analyticsId, trackEvent } from "@/lib/analytics";

export default function Analytics() {
  const path = usePathname();
  const lastPath = useRef("");
  useEffect(() => {
    if (!analyticsId || !path || /^\/(crm|quote|book-online)(\/|$)/.test(path)) return;
    const send = () => {
      if (!window.gtag || lastPath.current === path) return;
      lastPath.current = path;
      window.gtag("event", "page_view", { page_location: window.location.origin + path, page_referrer: "" });
    };
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href^="tel:"]')) trackEvent("phone_click");
    };
    send();
    document.addEventListener("freedom:analytics-ready", send);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("freedom:analytics-ready", send);
      document.removeEventListener("click", onClick);
    };
  }, [path]);
  if (!analyticsId || /^\/(crm|quote|book-online)(\/|$)/.test(path ?? "")) return null;
  return <>
    <Script id="ga4-config" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      window.gtag = function(){ window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', '${analyticsId}', { send_page_view: false, page_location: location.origin + location.pathname, page_referrer: "" });
      document.dispatchEvent(new Event('freedom:analytics-ready'));
    `}</Script>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} strategy="afterInteractive" />
  </>;
}
