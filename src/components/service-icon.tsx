import { Sparkles, ShieldCheck, Smile, HeartPulse, Globe } from "lucide-react";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "sparkles":
      return <Sparkles className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "smile":
      return <Smile className={className} />;
    case "heart":
      return <HeartPulse className={className} />;
    case "globe":
      return <Globe className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}
