# Contact measurement — GA4 / Google Ads

## Existing behaviour and scope
- The two consultation landing pages already have email, telephone and WhatsApp links in both languages.
- GA4 is only loaded with analytics consent. Keep advertising storage, advertising user data and ad personalisation denied; the calculator and assessment inputs remain local.
- The existing `contact_click` event (with `channel` and `placement`) remains unchanged for continuity. Each click now also emits exactly one of `email_click`, `phone_click`, `whatsapp_click`. These are **intent signals**, not delivered messages or received leads.
- Do not sum the aggregate and the three channel events; this would double-count the same actions. No email addresses, phone numbers, hrefs, message contents or assessment answers are added to event parameters.

## Release verification
1. Require CI build and browser QA to pass before merging; check production deployment after merge.
2. On each production consultation route, reject analytics, click a contact CTA, and verify no GA4 contact event is sent. Then grant consent and verify in the browser network inspector / GA4 DebugView that a single contact_click and the corresponding channel event are sent. Repeat after withdrawing consent. Use a test session and do not send real messages.
3. Confirm page_path, placement and channel in the events. Verify actual destination links and mobile display. Do not send personal data to GA4.
4. In GA4 Admin > Events, verify the three new events after they are received. Register event-scoped custom dimensions channel and placement if not already present and useful in reports.
5. Keep existing Google Ads contact_click conversion primary for continuity during the initial test; do not make the three channel events additional primary conversions. If imported for reporting, set them secondary.

## True lead tracking (not implemented)
There is no validated form receiver or confirmed booking integration in this static GitHub Pages implementation. Never send generate_lead on mailto/WhatsApp clicks or merely on a form submission attempt.
Before adding a form, provision an approved receiver (including access, retention, privacy notice, validation, spam protection and successful delivery to EMPV). Register generate_lead only after confirmed successful receipt; add idempotency to prevent duplicate lead events, and do not transmit form values or identifiers containing personal information to GA4.
If an appointment system is later used, record booking_completed only on confirmed booking; avoid counting both booking and lead as two primary conversions for the same lead.
After end-to-end testing, mark generate_lead as a GA4 key event and import into Google Ads as primary; change contact_click to secondary when the new measurement is reliable. Configure call reporting separately, if available for the account, and use a qualified call threshold agreed with EMPV. Avoid counting phone_click as a completed call.
