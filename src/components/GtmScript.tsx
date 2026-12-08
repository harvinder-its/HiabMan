import Script from "next/script";
import { gtm } from "@/lib/site";

/**
 * Google Tag Manager loader.
 * The container loader is injected after first paint (afterInteractive) so it
 * never blocks the critical path. Call, text and form events are pushed to
 * dataLayer and mapped to GA4 tags inside the GTM container; because every
 * tracked event is user-initiated (a click or form submit), dataLayer queues
 * it and GTM drains the queue as soon as gtm.js loads, so no event is lost.
 * A noscript iframe goes into <body> for the JS-disabled case.
 */
export default function GtmScript() {
  return (
    <>
      <Script
        id="gtm"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtm.id}`}
      />
      <noscript dangerouslySetInnerHTML={{ __html: gtmBodyNoscriptHtml() }} />
    </>
  );
}

function gtmBodyNoscriptHtml() {
  return `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtm.id}" height="0" width="0" style="display:none;visibility:hidden" title="GTM" aria-hidden="true"></iframe>`;
}
