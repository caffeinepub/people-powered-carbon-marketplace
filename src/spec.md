# Specification

## Summary
**Goal:** Add a simple, client-only email capture form on the landing page to collect early investor/partner interest without sending or storing data.

**Planned changes:**
- Add an on-page email capture UI to the landing page in a prominent spot (e.g., within the Hero area near the primary CTA and/or near the bottom before the footer) while keeping the existing section order.
- Implement basic client-side email validation with an inline error message for invalid submissions.
- Implement a submit action that shows an inline thank-you/success confirmation state for valid emails (no backend, no persistence).

**User-visible outcome:** Visitors can enter an email on the landing page; invalid emails show an inline error, and valid submissions show a thank-you confirmation without sending or storing the email.
