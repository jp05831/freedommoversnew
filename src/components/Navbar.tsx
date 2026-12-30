"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { business } from "@/data/business";
type NavigationGroup = { name: string; links: { label: string; href: string }[] };

export default function Navbar({ groups }: { groups: NavigationGroup[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const close = () => { setOpen(false); setActive(""); };

  return (
    <header className="reference-header" onKeyDown={(event) => { if (event.key !== "Escape") return;
      if (active) {
        event.currentTarget.querySelector<HTMLButtonElement>(".reference-nav-group button[aria-expanded=true]")?.focus();
        setActive("");
      } else if (open) {
        event.currentTarget.querySelector<HTMLButtonElement>(".reference-menu")?.focus();
        close();
      } }}>
      <a href="#main-content" className="reference-skip">Skip to content</a>
      <div className="reference-header-inner">
        <Link href="/" aria-label={`${business.logo.alt} home`} onClick={close}>
          <Image src={business.logo.src} width={156} height={78} alt={business.logo.alt} className="reference-logo" unoptimized preload />
        </Link>
        <nav aria-label="Main navigation" id="main-navigation" className={open ? "reference-nav is-open" : "reference-nav"}>
          {groups.map(group => (
            <div className="reference-nav-group" key={group.name}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && !open) setActive(""); }}>
              <button type="button" aria-controls={`menu-${group.name.toLowerCase()}`} aria-expanded={active === group.name} onClick={() => setActive(active === group.name ? "" : group.name)}>{group.name}<ChevronDown size={15} aria-hidden="true" /></button>
              <div id={`menu-${group.name.toLowerCase()}`} className="reference-dropdown" data-wide={group.links.length > 7} hidden={active !== group.name}>
                {group.links.map(link => <Link prefetch={false} href={link.href} key={link.href} onClick={close}>{link.label}</Link>)}
              </div>
            </div>
          ))}
          <Link href="/about" onClick={close}>About us</Link>
          <Link href="/contact" onClick={close}>Contact</Link>
        </nav>
        <div className="reference-header-actions">
          <Link href={pathname === "/" ? "#free-quote" : "/estimate"} className="reference-button" onClick={close}>Get a quote</Link>
          <div className="reference-phone">
            <a href={`tel:${business.telephone}`} aria-label={`Call ${business.phone}`} className="reference-button"><Phone size={20} aria-hidden="true" /><span>{business.phone}</span></a>
            <small>{business.hours}</small>
          </div>
          <button className="reference-menu" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-controls="main-navigation" aria-expanded={open}
            onClick={() => { setOpen(!open); setActive(""); }}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}
