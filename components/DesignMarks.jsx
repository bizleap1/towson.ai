/**
 * Shared visual language for the Towson.AI homepage:
 * ✳ asterisk, pillar shapes (circle / tile / diamond), eyebrows, pill buttons, text links, dot grids.
 */

export const ROSE = "#C94B62";
export const AMBER = "#EE9E29";
export const BLUE = "#337DC7";
export const PILLAR_COLOURS = [ROSE, AMBER, BLUE];

export function Asterisk({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      {[0, 45, 90, 135].map((r) => (
        <rect key={r} x="18.6" y="2" width="2.8" height="36" rx="1.4" fill="currentColor" transform={`rotate(${r} 20 20)`} />
      ))}
    </svg>
  );
}

/** kind: "circle" (Mensen), "tile" (Processen), "diamond" (Data en AI) */
export function PillarShape({ kind = "circle", colour = ROSE, className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      {kind === "circle" && <circle cx="20" cy="20" r="18" fill={colour} />}
      {kind === "tile" && <rect x="3" y="3" width="34" height="34" rx="8" fill={colour} />}
      {kind === "diamond" && <rect x="8" y="8" width="24" height="24" rx="4" fill={colour} transform="rotate(45 20 20)" />}
    </svg>
  );
}
export const PILLAR_KINDS = ["circle", "tile", "diamond"];

export function Eyebrow({ children, dark = false, className = "" }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${dark ? "text-[#F7F4EF]/60" : "text-[#171717]/55"
        } ${className}`}
    >
      <Asterisk className="h-3.5 w-3.5 text-[#C94B62]" />
      {children}
    </p>
  );
}

/** Text-only pill button with clean hover colour transition. */
export function PillButton({ children, onClick, href, variant = "rose", className = "", ...rest }) {
  const styles = {
    rose: "bg-[#C94B62] text-white hover:bg-[#171717]",
    ink: "bg-[#171717] text-white hover:bg-[#C94B62]",
    light: "bg-[#FBEFF1] text-[#171717] hover:bg-[#C94B62] hover:text-white",
  }[variant];
  const cls = `inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-7 text-[15px] font-medium transition-all duration-200 hover:-translate-y-0.5 ${styles} ${className}`;
  return href ? (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  ) : (
    <button type={rest.type || "button"} onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  );
}

/** Underlined text link with clean colour and underline hover transition. */
export function ArrowLink({ children, href, onClick, dark = false, external = false, className = "" }) {
  const cls = `inline-flex cursor-pointer items-center border-b pb-1 text-[15px] font-medium transition-colors duration-200 ${dark
      ? "border-[#F7F4EF]/30 text-[#F7F4EF] hover:border-[#C94B62] hover:text-[#C94B62]"
      : "border-[#171717]/30 text-[#171717] hover:border-[#C94B62] hover:text-[#C94B62]"
    } ${className}`;
  if (href)
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

/** Decorative dot grid (colour comes from the text colour). */
export function DotMatrix({ className = "" }) {
  return <div aria-hidden="true" className={`dot-matrix ${className}`} />;
}

// Dutch messages for the browser's required-field check (instead of "Please fill out this field")
export const nlRequired = (msg) => ({
  onInvalid: (e) => e.currentTarget.setCustomValidity(msg),
  onInput: (e) => e.currentTarget.setCustomValidity(""),
});