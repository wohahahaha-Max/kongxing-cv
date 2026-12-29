// Registers this site's local operation with the agent runtime.
// Hard boundary: get_ticket_summary returns a field-whitelisted copy of the
// local ticket scan — types, counts, scenario and risk score only. Ticket
// text and values can never pass through, even if page code put them in
// window.__ticketSummary.

const ALLOWED_TYPES = new Set([
  "phone", "email", "secret_key", "id_number", "card_number",
  "order_number", "qr_code", "address", "name", "location",
]);
const ALLOWED_SCENARIOS = new Set(["public", "social", "vendor", "internal"]);
const ALLOWED_RISK_GRADES = new Set(["Low", "Caution", "High", "Critical"]);

function sanitizeSummary(raw) {
  if (!raw || typeof raw !== "object") {
    return { scanned: false, found: {}, total: 0, note: "no local ticket scan yet" };
  }
  const found = {};
  let total = 0;
  if (raw.found && typeof raw.found === "object") {
    for (const [type, count] of Object.entries(raw.found)) {
      if (!ALLOWED_TYPES.has(type)) continue;
      const n = Number.isInteger(count) && count > 0 ? Math.min(count, 999) : 0;
      if (n > 0) { found[type] = n; total += n; }
    }
  }
  const out = { scanned: true, found, total, note: "metadata only; values discarded" };
  if (ALLOWED_SCENARIOS.has(raw.scenario)) out.scenario = raw.scenario;
  if (Number.isInteger(raw.risk_score) && raw.risk_score >= 0 && raw.risk_score <= 100) {
    out.risk_score = raw.risk_score;
  }
  if (ALLOWED_RISK_GRADES.has(raw.risk_grade)) out.risk_grade = raw.risk_grade;
  return out;
}

export function registerActions(actions) {
  actions.register({
    name: "get_ticket_summary",
    description:
      "Read the redacted summary of the visitor's local ticket scan: entity types and counts " +
      "only (e.g. phone: 1, order_number: 1), plus scenario and the locally computed leak-risk " +
      "score (0-100) and grade. Never returns ticket text or values. If scanned is false, the " +
      "visitor must run the local check on the page first.",
    effect: "read",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => sanitizeSummary(
      typeof window !== "undefined" ? window.__ticketSummary : undefined),
  });
}
