import Image from "next/image";
import Link from "next/link";
import dashboard from "../../public/images/messaging-dashboard.png";
import { siteLinks } from "../lib/site-links";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.copy}>
        <h1 id="hero-heading">Your customers.<br /><em>Connected.</em></h1>
        <p className={styles.description}>Send the code. Share the update. Keep in touch.<br />SMS and email, together in one workspace.</p>
        <div className={styles.actions} data-reveal data-reveal-delay="200">
          <Link href={siteLinks.getStarted} className={styles.primary}>Explore PingStack <span aria-hidden="true">→</span></Link>
          <Link href="#developers" className={styles.secondary}>Explore the API <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className={styles.stage}>
        <div className={styles.bottomGlow} aria-hidden="true" />
        <figure className={styles.dashboard}>
          <div className={styles.windowBar}><div aria-hidden="true"><i /><i /><i /></div><span>YOUR MESSAGING WORKSPACE</span><span aria-hidden="true">↗</span></div>
          <Image src={dashboard} alt="PingStack dashboard with messaging tools, channel performance, and API integration settings" sizes="(max-width: 700px) 94vw, (max-width: 1200px) 52vw, 720px" preload />
        </figure>
        <figure className={styles.chart} aria-labelledby="hero-chart-title">
          <figcaption className={styles.cardHeading}><span id="hero-chart-title">Message activity</span><span className={styles.demo}>Demo</span></figcaption>
          <div className={styles.chartSummary}><div><span className={styles.smallLabel}>Message activity</span><strong>12,840<span aria-hidden="true">↗</span></strong></div><span className={styles.period}>This week</span></div>
          <svg className={styles.graph} viewBox="0 0 300 130" role="img" aria-label="Illustrative SMS and email activity trending upward through the week">
            <defs><linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity=".28" /><stop offset="100%" stopColor="var(--accent)" stopOpacity="0" /></linearGradient></defs>
            <g stroke="var(--line)" strokeDasharray="3 5"><path d="M0 25H300M0 65H300M0 105H300" /></g>
            <path d="M4 112L40 101L76 106L112 72L148 79L184 47L220 54L256 23L294 12V130H4Z" fill="url(#hero-chart-fill)" />
            <path className={styles.emailLine} d="M4 121L40 115L76 117L112 102L148 105L184 83L220 87L256 65L294 56" fill="none" stroke="var(--muted)" strokeWidth="2" strokeDasharray="4 5" />
            <path className={styles.smsLine} pathLength="1" d="M4 112L40 101L76 106L112 72L148 79L184 47L220 54L256 23L294 12" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
            <circle className={styles.chartPoint} cx="294" cy="12" r="5" fill="var(--accent)" stroke="var(--surface)" strokeWidth="3" />
          </svg>
          <div className={styles.axis} aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          <div className={styles.legend}><span><i /> SMS</span><span><i /> Email</span><span>Illustrative activity</span></div>
        </figure>
        <div className={styles.messageCard}>
          <div className={styles.cardHeading}><span>Delivery feed</span><span className={styles.demo}>Demo</span></div>
          <div className={styles.feedRow}><span className={styles.messageIcon} aria-hidden="true">↗</span><div><strong>Order update</strong><p>Your order is on its way.</p></div><span className={styles.delivered}>Sent</span></div>
          <div className={styles.feedRow}><span className={styles.messageIcon} aria-hidden="true">#</span><div><strong>Verification code</strong><p>Your code is 482 019.</p></div><span className={styles.delivered}>Sent</span></div>
          <div className={styles.feedRow}><span className={styles.messageIcon} aria-hidden="true">@</span><div><strong>Welcome email</strong><p>A new connection starts here.</p></div><span className={styles.delivered}>Sent</span></div>
          <p className={styles.feedFootnote}>SMS + EMAIL / ONE WORKSPACE</p>
        </div>
        <div className={styles.stageCaption}><span /> One workspace. Every conversation.</div>
      </div>
    </section>
  );
}
