"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Wallet01Icon, Message01Icon, Mail01Icon, ChartLineData01Icon, UserGroupIcon, CodeIcon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons";

export default function MessagingWorkflow() {
  const glowRef = useRef<HTMLDivElement>(null);
  function moveSpotlight(event: PointerEvent<HTMLDivElement>) {
    const glow = glowRef.current;
    if (!glow || event.pointerType === "touch") return;
    const bounds = glow.getBoundingClientRect();
    glow.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    glow.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  }
  return (
    <section id="how-it-works" aria-labelledby="workflow-heading" className="workspace-section bg-surface px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div data-reveal className="workspace-intro workspace-intro-compact">
          <h2 id="workflow-heading" className="workspace-heading"><span>Your workspace,</span> <span>at a glance.</span></h2>
        </div>
        <div ref={glowRef} className="dashboard-glow" onPointerMove={moveSpotlight}><div className="dashboard-preview" aria-label="Illustration of the Sendlyt workspace overview">
          <aside className="dashboard-sidebar" aria-hidden="true">
            <div className="dashboard-brand"><Image src="/sendlyt-brand-v2/app-icon.svg" alt="" width={36} height={36} /><strong>Sendlyt</strong></div>
            <p>WORKSPACE</p><div className="dashboard-nav-active"><HugeiconsIcon icon={ChartLineData01Icon} size={16} /><span>Overview</span></div><div><HugeiconsIcon icon={Message01Icon} size={16} /><span>Messaging</span></div><div className="dashboard-subnav">Message activity<br />Automations<br />Contacts &amp; lists<br />Email configuration</div><div><HugeiconsIcon icon={Mail01Icon} size={16} /><span>Marketing</span></div><div><HugeiconsIcon icon={CodeIcon} size={16} /><span>Developers</span></div><div><HugeiconsIcon icon={UserGroupIcon} size={16} /><span>Account setup</span></div><div><HugeiconsIcon icon={Wallet01Icon} size={16} /><span>Billing &amp; credits</span></div><div><HugeiconsIcon icon={CodeIcon} size={16} /><span>Settings</span></div>
          </aside>
          <div className="dashboard-main">
            <div className="dashboard-top"><span>Workspace <b>/</b> <strong>Overview</strong></span><span className="dashboard-top-action">+ &nbsp;Create automation</span></div>
            <div className="dashboard-content">
              <h3>Workspace overview</h3><p className="dashboard-welcome">Welcome back. Here is what is happening with your Sendlyt workspace.</p>
              <div className="dashboard-columns"><div className="dashboard-left">
                <div className="dashboard-panel dashboard-wallet"><div className="dashboard-panel-title"><span><HugeiconsIcon icon={Wallet01Icon} size={20} /> Your wallet</span><small>View wallet</small></div><p>Available balance</p><div className="dashboard-balance"><strong>&#8358;10.00</strong><span>+ &nbsp;Fund wallet</span></div><div className="dashboard-wallet-note">One wallet for your messaging needs.</div></div>
                <div className="dashboard-panel dashboard-activity"><div className="dashboard-panel-title"><span>Transaction activity</span><HugeiconsIcon icon={ChartLineData01Icon} size={21} /></div><p>A closer look at your wallet transactions over time.</p><div className="dashboard-empty"><HugeiconsIcon icon={ChartLineData01Icon} size={30} /><span>Your activity starts here</span></div></div>
              </div><div className="dashboard-quick"><h4>Quick actions</h4><p>A shortcut to your next task.</p><div><HugeiconsIcon icon={Message01Icon} size={20} /><span><strong>Create automation</strong><small>Automate your SMS and email messages</small></span><HugeiconsIcon icon={ArrowUpRight01Icon} size={16} /></div><div><HugeiconsIcon icon={UserGroupIcon} size={20} /><span><strong>Manage contacts</strong><small>Keep your audience organized</small></span><HugeiconsIcon icon={ArrowUpRight01Icon} size={16} /></div><div><HugeiconsIcon icon={Mail01Icon} size={20} /><span><strong>Create a campaign</strong><small>Make your next email count</small></span><HugeiconsIcon icon={ArrowUpRight01Icon} size={16} /></div><h4><HugeiconsIcon icon={CodeIcon} size={20} /> Developer access</h4><p>Connect your app to Sendlyt.</p></div></div>
            </div>
          </div>
        </div></div>
      
      </div>
    </section>
  );
}
