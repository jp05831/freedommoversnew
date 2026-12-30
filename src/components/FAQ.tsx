import { Minus, Plus } from "lucide-react";

export default function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="reference-faq">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>
            {question}
            <span aria-hidden="true"><Plus size={18} /><Minus size={18} /></span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
