import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { siteLinks } from "../lib/site-links";

const options = [
  { name: "Starter", description: "For getting started with messaging", price: "\u20a66,999", unit: "/ month", detail: "Indicative monthly price", features: ["500 SMS credits per month", "5,000 emails per month", "Dashboard and contact management"], subject: "Sendlyte Starter plan" },
  { name: "Growth", description: "For growing businesses", price: "\u20a619,999", unit: "/ month", detail: "Indicative monthly price", features: ["2,000 SMS credits per month", "25,000 emails per month", "Campaigns and templates", "Developer API access"], subject: "Sendlyte Growth plan", featured: true },
  { name: "Enterprise", description: "For messaging at scale", price: "Custom", unit: "", detail: "Tailored to your sending needs", features: ["Custom SMS and email allowances", "Dashboard and API access", "Talk through your setup"], subject: "Sendlyte Enterprise plan" },
];

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-white px-6 py-24 text-[#172b35] max-sm:px-4 max-sm:py-[4.5rem]">
      <div id="how-it-works" className="mx-auto max-w-[1320px]">
        <div className="mx-auto mb-16 max-w-[800px] text-center max-sm:mb-10 [&_h2]:!text-[#172b35] [&>p:last-child]:mx-auto [&>p:last-child]:mt-[1.4rem] [&>p:last-child]:text-[1.1rem] [&>p:last-child]:leading-[1.7] [&>p:last-child]:text-[#66757d]" data-reveal>
         
          <h2 id="pricing-heading">Find the right plan for your business.</h2>
          <p>Messaging that grows with you, from your first send to your next big milestone.</p>
        </div>
        <div className="grid grid-cols-3 border border-[#e1e5e5] bg-white max-[900px]:grid-cols-1">
          {options.map((option) => (
            <article className="flex min-w-0 flex-col p-[clamp(1.8rem,3vw,3rem)] [&+article]:border-l [&+article]:border-[#e1e5e5] max-[900px]:[&+article]:border-t max-[900px]:[&+article]:border-l-0 [&_h3]:text-[1.6rem] [&_h3]:font-semibold [&_h3]:tracking-[-.04em]" key={option.name}>
              <h3>{option.name}</h3>
              <p className="mt-2 min-h-12 text-base leading-normal text-[#66757d] max-[900px]:min-h-0">{option.description}</p>
              <div className="mt-8 border-b border-[#e1e5e5] pb-8 [&_strong]:text-[clamp(2.3rem,3.6vw,3.25rem)] [&_strong]:font-medium [&_strong]:leading-[1.15] [&_strong]:tracking-[-.06em] [&_span]:text-base [&_span]:text-[#66757d] [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-normal [&_p]:text-[#66757d]"><div><strong>{option.price}</strong><span>{option.unit}</span></div><p>{option.detail}</p></div>
              <ul className="mt-8 mb-12 grid list-none gap-[1.15rem] p-0">{option.features.map((feature) => <li className="flex items-start gap-3 text-base leading-normal text-[#586b74]" key={feature}><HugeiconsIcon className="mt-[.15rem] shrink-0 text-[#b65c08]" icon={Tick02Icon} size={19} aria-hidden="true" /><span>{feature}</span></li>)}</ul>
              <a className={`mt-auto flex min-h-14 items-center justify-center rounded-[10px] border text-center text-[.95rem] font-bold transition-colors motion-reduce:transition-none ${option.featured ? "border-[#f77f00] bg-[#f77f00] hover:bg-[#fcbf49]" : "border-[#d9dfe0] bg-[#f4f6f5] hover:bg-[#e9edec]"}`} href={`${siteLinks.contact}?subject=${encodeURIComponent(option.subject)}`}>Ask about {option.name}</a>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-[75ch] text-center text-sm leading-[1.6] text-[#66757d]">Prices and allowances are indicative and subject to change. Contact us to confirm current plan details.</p>
      </div>
    </section>
  );
}
