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
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Soft rounded badge backdrop */}
        <rect
          width="48"
          height="48"
          rx="14"
          fill={invert ? "rgba(255,255,255,0.12)" : "#E6F4F3"}
        />
        {/* Clean stylized tooth silhouette */}
        <path
          d="M17.5 11.5C14.2 11.5 11.5 14.3 11.5 18C11.5 22.8 14.2 26.8 15.6 31.8C16.2 33.9 17.4 36.2 19.2 36.2C20.9 36.2 21.3 33.3 22.2 30.8C22.8 29.1 23.3 28.4 24 28.4C24.7 28.4 25.2 29.1 25.8 30.8C26.7 33.3 27.1 36.2 28.8 36.2C30.6 36.2 31.8 33.9 32.4 31.8C33.8 26.8 36.5 22.8 36.5 18C36.5 14.3 33.8 11.5 30.5 11.5C28.1 11.5 26.1 12.8 24 12.8C21.9 12.8 19.9 11.5 17.5 11.5Z"
          fill={invert ? "#FFFFFF" : "#FFFFFF"}
          stroke={invert ? "#FFFFFF" : "#0B968F"}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Sweeping arrow smile across the tooth */}
        <path
          d="M15.5 22.5C18.5 26.5 28.5 26.8 33.5 21.2"
          stroke="#9DCE23"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M29.4 20.6L33.8 20.8L33.5 25.1"
          stroke="#9DCE23"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-serif text-lg font-semibold tracking-tight",
              invert ? "text-white" : "text-ink"
            )}
          >
            Smile <span className={invert ? "text-accent" : "text-primary"}>Concepts</span>
          </span>
          <span
            className={cn(
              "text-[10px] font-medium uppercase tracking-[0.16em] mt-1",
              invert ? "text-white/70" : "text-muted-foreground"
            )}
          >
            Dental Clinic · Mumbai
          </span>
        </span>
      )}
    </span>
  );
}
