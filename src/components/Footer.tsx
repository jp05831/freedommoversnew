import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";
import { footerGroups } from "@/data/site-navigation";
import { socials } from "@/data/socials";

export default function Footer() {
  const groups = footerGroups();
  const links = (items: typeof groups[number]["links"]) => <ul>{items.map(item => <li key={item.href}><Link prefetch={false} href={item.href}>{item.label}</Link></li>)}</ul>;
  return (
    <footer className="reference-footer fl-footer">
      <div className="reference-wrap">
        <div className="fl-footer-brand">
          <Link href="/" aria-label={`${business.logo.alt} home`}><Image src={business.logo.src} width={152} height={76} unoptimized loading="lazy" alt={business.logo.alt} /></Link>
          <div><p>Miramar, Florida</p><p>{business.hours} Eastern</p><a href={`tel:${business.telephone}`}>{business.phone}</a></div>
          <div className="fl-socials" aria-label="Social media">{socials.map(profile => <a key={profile.name} href={profile.href} aria-label={profile.name}>{profile.icon}</a>)}</div>
        </div>
        <nav className="fl-footer-desktop" aria-label="Footer">
          {groups.map(group => <section key={group.name}><h2>{group.name}</h2>{links(group.links)}</section>)}
        </nav>
        <nav className="fl-footer-mobile" aria-label="Footer">
          {groups.map(group => <details key={group.name}><summary>{group.name}</summary>{links(group.links)}</details>)}
        </nav>
        <p className="reference-footer-bottom">© {new Date().getFullYear()} {business.name}. Florida moves only.</p>
      </div>
    </footer>
  );
}
