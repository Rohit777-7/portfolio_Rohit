// Load the "Rohit's AI" voice assistant (my Shifra AI widget) without slowing down page load:
// it is added only after the intro has finished and the browser is idle.

const SRC = "https://ai-agent-rohit.vercel.app/assistant.js";
const USER_ID = "6b03e85bda7f78d1cc62cfd4";

let requested = false;

export function loadAssistant() {
  if (requested || typeof window === "undefined") return;
  requested = true;
  const add = () => {
    if (document.querySelector(`script[src="${SRC}"]`)) return;
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.dataset.userId = USER_ID;
    s.dataset.offset = "20";
    document.body.appendChild(s);
  };
  if ("requestIdleCallback" in window) window.requestIdleCallback(add, { timeout: 3000 });
  else setTimeout(add, 1200);
}
