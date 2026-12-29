# Gate Ticket Demo (cross-site)

Fictional support-ticket site at https://kongxing.cv/gate-ticket/ — a different
origin from ShareShield Gate (https://wohahahaha-max.github.io/shareshield-gate/).

Flow: ticket text is checked locally on this page (patterns + risk score,
vendor scenario) → redacted preview → only with visitor agreement does the
ticket agent ask the ShareShield Gate network on the other origin, passing
counts/scenario/score only. The runtime consent card asks again before any
peer contact. Ticket text and values never leave this page; the local action
`get_ticket_summary` is field-whitelisted to types/counts/scenario/score.

Honest boundaries:
- Demo mode: agent answers are mock until the visitor adds their own AI key
  (use a low-limit key; keys are stored in this browser's local storage).
- The agent runtime is loaded unmodified from ShareShield Gate's origin
  (same publisher, Apache 2.0; see runtime/LICENSE.txt for the vendored
  sandbox worker). This page's manifest/network/actions live here.
- Nothing is really submitted; the ticket and its phone/order are fictional.
- Detection recall (ShareShield synthetic set): 94.4% (85/90), 85% including
  addresses. No detector catches everything — eyeball the preview.
