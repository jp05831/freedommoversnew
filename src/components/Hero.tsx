import Link from "next/link";

export default function Hero({ title, subtitle, showCTA = true }: {
  title: string;
  subtitle: string;
  showCTA?: boolean;
}) {
  return (
    <section className="reference-page-hero">
      <div className="reference-wrap">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {showCTA && <Link className="reference-button" href="/estimate">Get a free estimate</Link>}
      </div>
    </section>
  );
}
