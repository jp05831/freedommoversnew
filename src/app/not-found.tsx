import Link from "next/link";

export default function NotFound() {
  return <section className="mx-auto max-w-3xl px-5 py-20">
    <h1 className="text-4xl font-bold">Page not found</h1>
    <p className="my-5 text-gray-700">Find moving services, check our service area or ask for an estimate.</p>
    <ul className="space-y-3 underline">
      <li><Link href="/">Freedom Movers home</Link></li>
      <li><Link href="/services/local-moving">Local moving services</Link></li>
      <li><Link href="/areas-served">Areas we serve</Link></li>
      <li><Link href="/estimate">Get a free quote</Link></li>
    </ul>
  </section>;
}
