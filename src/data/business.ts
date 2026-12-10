import { locations } from "@/data/locations";

export const business = {
  name: "Freedom Movers",
  url: "https://freedommovers.co",
  phone: "(267) 414-9751",
  telephone: "+12674149751",
  logo: "/images/logo.png",
  displayLogo: "/images/freedom-movers-logo-192.webp",
  city: "Miramar",
  region: "Florida",
  serviceAreas: locations.map(({ name }) => name),
  hours: ["Mon–Sat: 7 AM – 7 PM", "Sun: By appointment"],
  email: null,
  registration: null,
  googleBusinessProfile: null,
  socialProfiles: [] as string[],
  description: "Freedom Movers is a professional moving company serving Miramar, Pembroke Pines and South Florida. Get a free quote for your residential or commercial move.",
};

export const phoneHref = `tel:${business.telephone}`;
