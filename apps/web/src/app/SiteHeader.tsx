import { Btn, LogoMark } from "@succor/ui";
import styles from "./SiteHeader.module.css";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#engagements", label: "Engagements" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <nav className={styles.nav} aria-label="Primary">
      <a href="#top" className={styles.brand}>
        <LogoMark size={30} />
        <span className={styles.brandName}>
          <b>SUCCOR</b>
          <span>INNOVATIONS LIMITED</span>
        </span>
      </a>

      <div className={styles.links}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>

      <Btn href="#contact" variant="primary">
        Start a project
      </Btn>

      <details className={styles.mobileMenu}>
        <summary>Menu</summary>
        <div className={styles.links}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </details>
    </nav>
  );
}
