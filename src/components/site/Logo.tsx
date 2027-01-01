import { LOGO_LETTERS, LOGO_SWOOSH, LOGO_VIEWBOX } from "@/components/ui/logo-paths";

/** The SERMA mark: letters in the text colour, swoosh in the accent of whatever it sits on. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={`logo${className ? ` ${className}` : ""}`} aria-hidden="true" focusable="false">
      <path d={LOGO_LETTERS} fill="currentColor" />
      <path d={LOGO_SWOOSH} className="logo-swoosh" />
    </svg>
  );
}
