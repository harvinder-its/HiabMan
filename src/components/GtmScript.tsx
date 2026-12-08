import Script from "next/script";
import { gtm } from "@/lib/site";

/**
 * Google Tag Manager loader, deferred to a main-thread idle gap.
 *
 * The inline bootstrap below is tiny and runs immediately: it creates
 * `dataLayer` and schedules the real gtm.js (~185 KB, ~200 ms of main-thread
 * evaluation) onto `requestIdleCallback` instead of the window load event.
 *
 * Why idle rather than load: gtm.js's evaluation used to land in the busy
 * hydration window and inflate Total Blocking Time. Pushing it to an idle
 * gap keeps TBT down. `dataLayer` is defined first, so every tracked event
 * (call/text/email clicks, form submits) still queues and the container fires
 * it as soon as gtm.js arrives. The GA4 pageview fires a little later, which
 * is fine for a lead-capture site where all meaningful events are user taps.
 *
 * A timeout bounds the wait: if the main thread never goes quiet, gtm.js still
 * loads, so no session is left untracked. The noscript iframe covers JS-off.
 */
export default function GtmScript() {
  return (
    <>
      <Script
        id="gtm"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: gtmIdleBootstrap(gtm.id) }}
      />
      <noscript dangerouslySetInnerHTML={{ __html: gtmBodyNoscriptHtml() }} />
    </>
  );
}

function gtmIdleBootstrap(id: string) {
  // The bootstrap is kept minimal and synchronous; only the heavy gtm.js
  // fetch + eval is deferred. No quotes of untrusted data; `id` is a constant.
  return [
    "window.dataLayer=window.dataLayer||[];",
    "(function(){",
    "  function load(){",
    "    if(window.__gtmStarted)return;",
    "    window.__gtmStarted=true;",
    "    var s=document.createElement('script');",
    "    s.async=true;",
    `    s.src='https://www.googletagmanager.com/gtm.js?id=${id}';`,
    "    (document.head||document.documentElement).appendChild(s);",
    "  }",
    "  if('requestIdleCallback' in window){",
    "    requestIdleCallback(load,{timeout:2500});",
    "  }else{",
    "    setTimeout(load,2500);",
    "  }",
    "})();",
  ].join("\n");
}

function gtmBodyNoscriptHtml() {
  return `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtm.id}" height="0" width="0" style="display:none;visibility:hidden" title="GTM" aria-hidden="true"></iframe>`;
}
