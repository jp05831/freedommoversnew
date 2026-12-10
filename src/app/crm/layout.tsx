export const metadata = { title: "CRM", robots: { index: false, follow: false } };

export default async function CRMLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV !== "development") return children;
  const { CRMProvider } = await import("@/lib/crm/store");
  return <CRMProvider>{children}</CRMProvider>;
}
