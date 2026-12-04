import Image from "next/image";
import Link from "next/link";
import { siteLinks } from "../lib/site-links";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-canvas text-foreground" aria-labelledby="hero-heading">
      <div className="mx-auto grid min-h-[640px] max-w-[1440px] grid-cols-2 items-center gap-8 px-[6%] pt-12 pb-[70px] max-[700px]:min-h-0 max-[700px]:grid-cols-1 max-[700px]:gap-3 max-[700px]:px-[22px] max-[700px]:pt-[55px] max-[700px]:pb-[30px]">
        <div className="relative z-[1] max-w-[620px]">
          <h1 id="hero-heading" className="m-0 text-[clamp(52px,5.2vw,78px)] font-extrabold leading-[1.06] tracking-[-0.055em] max-[700px]:text-[clamp(46px,10vw,65px)]">Better messages.<br /><em className="font-inherit text-[#c15f00] [[data-theme=dark]_&]:text-[#fcbf49]">Closer connections.</em></h1>
          <p className="mt-[26px] max-w-[480px] text-lg leading-[1.7] text-muted max-[700px]:text-base">SMS and email for the moments that matter.</p>
          <Link href={siteLinks.getStarted} className="mt-8 inline-flex min-h-[54px] items-center justify-center gap-[34px] rounded-full border border-[#f77f00] bg-[#f77f00] px-6 text-sm font-bold text-[#003049] transition-colors duration-[180ms] hover:border-[#fcbf49] hover:bg-[#fcbf49]">Get started <span aria-hidden="true">→</span></Link>
        </div>
        <div className="flex min-w-0 items-center justify-center">
          <Image src="/images/sendlyte-robot.png" alt="" width={1024} height={1024} priority className="block h-auto w-full max-w-[540px] object-contain max-[700px]:max-w-[390px]" />
        </div>
      </div>
    </section>
  );
}
