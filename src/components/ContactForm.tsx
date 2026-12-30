import InquiryForm from "@/components/InquiryForm";

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  return <InquiryForm kind="contact" compact={compact} />;
}
