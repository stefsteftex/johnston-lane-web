import { OwnerNav } from "@/components/OwnerParts";

export default function OwnersLayout({ children }: { children: React.ReactNode }) {
  return <div className="pt-24 print:pt-0"><OwnerNav />{children}</div>;
}
