import Link from "next/link";
import { BreadcrumbData } from "./StructuredData";

export default function Breadcrumbs({ items, structured = true }: { items: { name: string; path: string }[]; structured?: boolean }) {
  return <>
    {structured && <BreadcrumbData items={items} />}
    <nav className="fl-breadcrumbs" aria-label="Breadcrumb">
      <ol><li><Link href="/">Home</Link></li>{items.map((item, index) => <li key={item.path}>
        <span aria-hidden="true">/</span>
        {index === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.path}>{item.name}</Link>}
      </li>)}</ol>
    </nav>
  </>;
}
