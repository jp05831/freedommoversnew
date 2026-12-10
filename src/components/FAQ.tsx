interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <div className="space-y-3">
      {items.map(({ question, answer }) => (
        <details key={question} className="rounded-lg border border-gray-200">
          <summary className="cursor-pointer px-5 py-4 font-medium text-dark">{question}</summary>
          <p className="px-5 pb-4 leading-relaxed text-gray-700">{answer}</p>
        </details>
      ))}
    </div>
  );
}
