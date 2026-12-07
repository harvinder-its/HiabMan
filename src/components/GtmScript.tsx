import Script from "next/script";
import { gtm } from "@/lib/site";

/**
 * Google Tag Manager loader.
 * The container loader is hoisted into <head> via next/script (beforeInteractive),
 * and a noscript iframe goes into <body> for the JS-disabled case.
 * Call, text and form events are pushed to dataLayer and mapped to GA4 tags
 * inside the GTM container, so this component only loads the container.
 */
export default function GtmScript() {
  return (
    <>
      <Script
        id="gtm"
        strategy="beforeInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtm.id}`}
      />
      <noscript dangerouslySetInnerHTML={{ __html: gtmBodyNoscriptHtml() }} />
    </>
  );
}

function gtmBodyNoscriptHtml() {
  return `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtm.id}" height="0" width="0" style="display:none;visibility:hidden" title="GTM" aria-hidden="true"></iframe>`;
}
