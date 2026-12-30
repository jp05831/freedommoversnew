import { locations } from "./locations";
import { resourceLinks } from "./resources";
import { showServiceDrafts, visibleServices } from "./services";

function servicesIn(category: "Moving" | "Services" | "Storage") {
  return visibleServices().filter(service => service.category === category).map(service => ({
    label: service.draft ? `${service.name} (draft)` : service.name,
    href: `/services/${service.slug}`,
  }));
}

const priority = ["florida", "south-florida", "miramar", "pembroke-pines", "miami", "fort-lauderdale", "hollywood", "weston", "broward-county", "miami-dade-county", "palm-beach-county"];
const areaLinks = priority.map(slug => locations.find(location => location.slug === slug)!).map(location => ({
  label: `${location.name} Movers`, href: `/areas-served/${location.slug}`,
}));
const allAreas = { label: "View all service areas", href: "/areas-served" };
const storageGuide = { label: "Florida storage planning", href: "/resources/storage-planning" };

export function navigationGroups() {
  return [
    { name: "Moving", links: [{ label: "General moving services", href: "/services" }, ...servicesIn("Moving")] },
    { name: "Services", links: servicesIn("Services") },
    { name: "Storage", links: [storageGuide, ...servicesIn("Storage")] },
    { name: "Locations", links: [allAreas, ...areaLinks] },
    { name: "Resources", links: [{ label: "All moving resources", href: "/resources" }, ...resourceLinks] },
  ];
}

export function footerGroups() {
  const [moving, services, storage, areas, resources] = navigationGroups();
  return [
    moving, storage,
    { ...areas, name: "Florida locations", links: [...areaLinks.slice(0, 8), allAreas] },
    services, resources,
    { name: "Company", links: [
      { label: "About us", href: "/about" }, { label: "Contact us", href: "/contact" },
      { label: "Customer reviews", href: "/#customer-testimonials" }, { label: "Get a free quote", href: "/estimate" },
      { label: "Service areas", href: "/areas-served" },
      ...(showServiceDrafts() ? [{ label: "Privacy policy (draft)", href: "/privacy-policy" }, { label: "Terms and conditions (draft)", href: "/terms" }] : []),
    ] },
  ];
}
