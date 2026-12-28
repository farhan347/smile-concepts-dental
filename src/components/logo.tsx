import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  invert?: boolean;
  compact?: boolean;
}

export function SmileConceptsLogo({
  className,
  invert = false,
  compact = false,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src={
          invert
            ? "/images/smile-concepts-logo-dark.png"
            : "/images/smile-concepts-logo.png"
        }
        alt="Smile Concepts Dental Clinic"
        width={600}
        height={220}
        priority={!invert}
        className={cn(
          "w-auto object-contain",
          compact ? "h-8" : invert ? "h-10 sm:h-11" : "h-9 sm:h-10"
        )}
      />
    </span>
  );
}
