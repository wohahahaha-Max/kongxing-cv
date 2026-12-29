// Boots the agent runtime only after the visitor agrees to contact the peer.
// The runtime itself is loaded from ShareShield Gate's origin (same publisher,
// Apache 2.0, unmodified); this page's own manifest/network live here on
// kongxing.cv. The peer call to Gate still goes through the runtime's
// allowed_peers policy and its consent card — booting contacts no peer.

let booted = null;

export async function bootTicketAgent() {
  if (booted) return booted;
  const status = document.querySelector("#assistant-status");
  const siteBase = new URL("./", import.meta.url).href;
  try {
    const { boot } = await import(
      "https://wohahahaha-max.github.io/shareshield-gate/runtime/index.js");
    booted = await boot("#agent-app", {
      originUrl: siteBase,
      sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
    });
    const engine = booted.engine;
    const needsKey = !engine.mockLLM && !engine.publisherFundedLLM
      && (!engine.byokKey || engine.byokKey === "demo");
    status.textContent = needsKey
      ? "Ticket agent needs your AI provider key. Add it in AI model settings below."
      : "Ticket agent ready (demo mode: mock answers until you add your own key). Paste the counts-only prompt below — Gate is contacted only after you allow it.";
    return engine;
  } catch (error) {
    status.textContent =
      "The ticket agent could not load. The local ticket check above still works on its own.";
    console.error("Ticket agent startup failed", error);
    booted = null;
    return null;
  }
}

if (typeof window !== "undefined") {
  window.__bootTicketAgent = bootTicketAgent;
}
