import Script from "next/script";
import { gtm } from "@/lib/site";

/**
 * Google Tag Manager loader.
 * The container loads on window load (lazyOnload), off the critical path and
 * without a head preload, so gtm.js (about 185 KB) never competes with the
 * LCP image for bandwidth. dataLayer is defined by the page before the
 * container loads, and every tracked event is user-initiated (a click, text
 * tap or form submit), so events queue on dataLayer and the container fires
 * them as soon as it loads. The GA4 pageview tag still fires, just after
 * window load. A noscript iframe goes into <body> for the JS-disabled case.
 */
export default function GtmScript() {
  return (
    <>
      <Script
        id="gtm"
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtm.id}`}
      />
      <noscript dangerouslySetInnerHTML={{ __html: gtmBodyNoscriptHtml() }} />
    </>
  );
}

function gtmBodyNoscriptHtml() {
  return `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtm.id}" height="0" width="0" style="display:none;visibility:hidden" title="GTM" aria-hidden="true"></iframe>`;
}
