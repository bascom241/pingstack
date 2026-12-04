import { HugeiconsIcon } from "@hugeicons/react";
import { CodeIcon, Message01Icon, Mail01Icon, UserGroupIcon, ChartLineData01Icon, Wallet01Icon } from "@hugeicons/core-free-icons";
import styles from "./ConnectionDiagram.module.css";
import BrandMark from "./BrandMark";

const nodes = [CodeIcon, Message01Icon, Mail01Icon, UserGroupIcon, ChartLineData01Icon, Wallet01Icon];
const paths = ["M70 55 V120 H210 V165", "M250 55 V165", "M430 55 V120 H290 V165", "M70 345 V280 H210 V235", "M250 345 V235", "M430 345 V280 H290 V235", "M355 200 H490"];

export default function ConnectionDiagram() {
  return (
    <div className={styles.diagram} aria-label="Your application connects to Sendlyte messaging">
      <svg className={styles.lines} viewBox="0 0 500 400" aria-hidden="true">
        {paths.map((path, index) => <g key={path}><path d={path} className={styles.track} /><path d={path} className={styles.pulse} style={{ animationDelay: `${index * -0.8}s` }} /></g>)}
      </svg>
      {nodes.map((icon, index) => <div key={index} className={`${styles.node} ${styles[`node${index + 1}`]}`} aria-hidden="true"><HugeiconsIcon icon={icon} size={24} /></div>)}
      <div className={styles.center}><BrandMark size={30} /><span>Connect with Sendlyte</span></div>
      <div className={styles.destination}><HugeiconsIcon icon={CodeIcon} size={20} aria-hidden="true" /><span>Your apps</span></div>
    </div>
  );
}
