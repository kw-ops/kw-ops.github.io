import {
  Code2,
  Smartphone,
  Globe,
  BrainCircuit,
  Cloud,
  Cog,
  Briefcase,
  MapPinned,
  Building2,
  Fingerprint,
  Vote,
  WalletCards,
  LayoutDashboard,
  Users,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  Globe,
  BrainCircuit,
  Cloud,
  Cog,
  Briefcase,
  MapPinned,
  Building2,
  Fingerprint,
  Vote,
  WalletCards,
  LayoutDashboard,
  Users,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = iconMap[name] ?? Code2;
  return <Component className={className} aria-hidden="true" />;
}
