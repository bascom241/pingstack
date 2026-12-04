import { HugeiconsIcon } from "@hugeicons/react";
import { Message01Icon, Mail01Icon, UserGroupIcon, CodeIcon, ChartLineData01Icon, Wallet01Icon } from "@hugeicons/core-free-icons";

const features = [
  { title: "SMS messaging", description: "Keep customers in the loop with messages for the moments that matter.", icon: Message01Icon, color: "#668de8" },
  { title: "Email campaigns", description: "Create email campaigns that keep your audience connected.", icon: Mail01Icon, color: "#52b98b" },
  { title: "Automations", description: "Automate your SMS and email messages from one workspace.", icon: ChartLineData01Icon, color: "#ed914c" },
  { title: "Contacts and lists", description: "Keep your audience organized and ready for your next message.", icon: UserGroupIcon, color: "#a185e6" },
  { title: "Developer access", description: "Connect your app to Sendlyt and make messaging part of your product.", icon: CodeIcon, color: "#ed7777" },
  { title: "Message activity", description: "See your messaging activity together in your workspace.", icon: ChartLineData01Icon, color: "#4cb6c9" },
  { title: "Email configuration", description: "Manage your email setup alongside the rest of your messaging.", icon: Mail01Icon, color: "#668de8" },
  { title: "One wallet", description: "Keep your messaging credits together in one place.", icon: Wallet01Icon, color: "#52b98b" },
];

export default function ProductShowcase() {
  return (
    <section id="products" className="bg-canvas-muted px-5 py-24 max-[520px]:px-4 max-[520px]:py-14" aria-labelledby="products-heading">
      <div className="section-heading-intro">
        <h2 id="products-heading">Everything you need to stay connected.</h2>
        <p>SMS, email, and the tools to bring your messages together.</p>
      </div>
      <div className="mx-auto grid max-w-[1180px] grid-cols-4 [--grid-line:color-mix(in_srgb,var(--foreground)_48%,var(--canvas-muted))] [background-image:repeating-linear-gradient(to_right,var(--grid-line)_0_7px,transparent_7px_15px),repeating-linear-gradient(to_bottom,var(--grid-line)_0_7px,transparent_7px_15px)] [background-size:100%_2px,2px_100%] bg-left-top bg-no-repeat max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
        {features.map((feature) => (
          <article className="min-h-[270px] px-9 py-12 [background-image:repeating-linear-gradient(to_right,var(--grid-line)_0_7px,transparent_7px_15px),repeating-linear-gradient(to_bottom,var(--grid-line)_0_7px,transparent_7px_15px)] [background-size:100%_2px,2px_100%] [background-position:bottom_left,top_right] bg-no-repeat transition-colors duration-200 motion-reduce:transition-none [@media(hover:hover)]:hover:bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] max-[520px]:min-h-0 max-[520px]:px-7 max-[520px]:py-10" key={feature.title}>
            <HugeiconsIcon icon={feature.icon} size={30} strokeWidth={1.5} color={feature.color} aria-hidden="true" />
            <h3 className="mt-8 mb-4 text-[1.2rem] font-bold leading-[1.3] tracking-[-0.025em] text-foreground max-[520px]:mt-5">{feature.title}</h3>
            <p className="max-w-[25ch] text-base leading-[1.65] text-muted">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
