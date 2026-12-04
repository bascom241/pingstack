"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { useReducedMotion } from "../lib/use-reduced-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Copy01Icon, Tick02Icon, Message01Icon, Mail01Icon } from "@hugeicons/core-free-icons";
import ConnectionDiagram from "./ConnectionDiagram";

const examples = {
  SMS: {
    endpoint: "POST /api/v1/sms/dispatch",
    code: `await fetch(\`\${baseUrl}/api/v1/sms/dispatch\`, {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${accessToken}\`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    senderId: "YOURBRAND",
    recipients: ["2348000000000"],
    messageBody: "Your order is ready!",
    transactional: true
  })
});`,
    note: "A 202 Accepted response means the request is queued, not that the message has been delivered.",
  },
  Email: {
    endpoint: "POST /api/v1/campaign",
    code: `await fetch(\`\${baseUrl}/api/v1/campaign\`, {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${accessToken}\`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "Customer welcome",
    templateId: savedTemplateId,
    subject: "Welcome aboard!",
    recipientRequests: [{ email: "ada@example.com", name: "Ada" }]
  })
});`,
    note: "This creates a campaign. After setup, use the campaign processing endpoint to begin sending.",
  },
};

export default function DeveloperSection() {
  const reduceMotion = useReducedMotion();
  const [channel, setChannel] = useState<keyof typeof examples>("SMS");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(examples[channel].code);
      setCopyState("copied");
    } catch { setCopyState("error"); }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyState("idle"), 2500);
  }

  return (
    <section id="developers" aria-labelledby="developers-heading" className="bg-surface px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div data-reveal className="developer-intro mx-auto text-center">
          
          <h2 id="developers-heading">Make every message <span>part of your product.</span></h2>

        </div>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <ConnectionDiagram />
        <div data-reveal data-reveal-delay="100" className="developer-panel min-w-0 overflow-hidden rounded-3xl border border-accent/15 bg-inset">
          <div className="developer-toolbar flex flex-wrap items-center justify-between gap-3 border-b border-accent/10 bg-surface p-4 sm:px-6">
            <div role="group" aria-label="Code example channel" className="developer-tabs flex gap-1 rounded-xl bg-inset p-1">
              {(["SMS", "Email"] as const).map((item) => <button key={item} type="button" aria-pressed={channel === item} aria-controls="api-code" onClick={() => {setChannel(item); setCopyState("idle");}} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${channel === item ? "bg-[#003049] text-white" : "text-muted hover:text-accent"}`}><HugeiconsIcon icon={item === "SMS" ? Message01Icon : Mail01Icon} size={17} aria-hidden="true" />{item}</button>)}
            </div>
            <button type="button" onClick={copyCode} className="developer-copy inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-accent hover:bg-inset"><HugeiconsIcon icon={copyState === "copied" ? Tick02Icon : Copy01Icon} size={16} aria-hidden="true" />{copyState === "copied" ? "Copied" : "Copy code"}</button>
          </div>
          <p className="developer-endpoint border-b border-accent/10 px-6 py-4 font-mono text-xs font-medium text-accent">{examples[channel].endpoint}</p>
          <motion.pre key={channel} initial={false} animate={{ opacity: [reduceMotion ? 1 : 0, 1] }} transition={{ duration: reduceMotion ? 0 : 0.25 }} id="api-code" tabIndex={0} aria-label={`${channel} JavaScript request example`} className="overflow-x-auto p-5 text-[12px] leading-7 text-code sm:p-6 sm:text-[13px]"><code>{examples[channel].code}</code></motion.pre>
          <p aria-live="polite" className="sr-only">{copyState === "copied" ? "Code copied to clipboard" : copyState === "error" ? "Copy unavailable. Select and copy the code manually." : ""}</p>
          {copyState === "error" && <p className="px-6 pb-3 text-sm text-muted">Select and copy the code manually; clipboard access is unavailable.</p>}
          <p className="developer-note border-t border-accent/10 bg-surface px-6 py-4 text-xs leading-relaxed text-muted">{examples[channel].note}</p>
        </div>
        </div>
      </div>
    </section>
  );
}
