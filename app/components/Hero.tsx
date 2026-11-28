import Image from "next/image";
import Link from "next/link";
import { siteLinks } from "../lib/site-links";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h1 id="hero-heading">Better messages.<br /><em>Closer connections.</em></h1>
          <p className={styles.description}>SMS and email for the moments that matter.</p>
          <Link href={siteLinks.getStarted} className={styles.primary}>Get started <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.visual}>
          <Image src="/images/sendlyte-robot.png" alt="" width={1024} height={1024} priority className={styles.robot} />
        </div>
      </div>
    </section>
  );
}
