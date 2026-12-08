# GA4 setup in the GTM container

The site already sends everything GTM needs. No site code changes are
required for this step. The GTM container (`GTM-WGP7RRTX`) is loaded by
the site on a main-thread idle gap (a few seconds after page load), and
the pageview tag fires when the container loads. That is fine for a
lead-capture site: every meaningful event is a user tap.

## What the site pushes to dataLayer

| dataLayer event | When | Extra fields |
| --- | --- | --- |
| `call_click` | Any `tel:` link tapped (header, footer, sticky bar, fallback buttons) | `label` (the link's class, e.g. `mc-call`, `header-phone`) |
| `text_click` | Any `sms:` link tapped | `label` |
| `email_click` | Any `mailto:` link tapped | `label` |
| `form_submit` | Quote form submitted successfully | `method` (always `online`), `page` (pathname, e.g. `/about`) |

Fallback text and email taps on the quote form are covered by
`text_click` and `email_click` automatically. A form that falls back to
the text/email buttons does not push its own event.

## Tags to create in GTM

Add a Google Analytics: GA4 configuration tag first. It needs the
GA4 Measurement ID from the client's property
(`Admin > Data Streams` in GA4). Set its trigger to `All Pages`.

Then one GA4 event tag per row below. Event name goes in the tag's
`Event name` field. Map the extra fields to GA4 event parameters.

| GA4 event name | Trigger | Event parameters |
| --- | --- | --- |
| `call_click` | Custom event, event name is `call_click` | `label` from `dataLabel.label` (rename the parameter to `cta` or `label` to taste) |
| `text_click` | Custom event, event name is `text_click` | `label` from `dataLabel.label` |
| `email_click` | Custom event, event name is `email_click` | `label` from `dataLabel.label` |
| `form_submit` | Custom event, event name is `form_submit` | `method` from `dataLabel.method`, `page` from `dataLabel.page` |

In the GTM event tag UI, expand `Event Parameters` and add a parameter
for each field: parameter name (e.g. `label`), value
`{{dataLayer.label}}` style variable (GTM exposes dataLayer fields as
variables named after the key). If the variable is not listed, create a
`Data Layer` variable with the matching key.

## Verify

1. Publish the container.
2. Open hiabman.co.nz in an incognito window with the GA4 debugger
   extension (or DevTools console: `debug_mode: true` on
   `dataLayer` before GTM loads is not available after publish, so use
   the GA4 DebugView instead).
3. Real-time > DebugView should show:
   - `page_view` a few seconds after the page loads
   - `call_click` when a call link is tapped
   - `form_submit` after a quote form submission (test with the
     fallback: a test submission that reaches the real mailbox is best
     avoided; a test on a staging or preview deployment is safer)

## GA4 side (optional)

Key events: mark `call_click`, `text_click` and `form_submit` as key
events in GA4 (`Admin > Events`) so they show in the key-events report.
`email_click` is a low-intent signal; leave it as a regular event.

## Notes

- The leads sheet (Google Sheet via `/api/track`) is a separate
  pipeline and does not depend on this setup. See `docs/leads-sheet-setup.md`.
- GTM loads after the main thread settles (an idle gap, capped at 2.5s).
  A pageview always fires, just a few seconds after first paint. No
  events are lost: user-initiated events queue on `dataLayer` and fire
  when the container loads.
