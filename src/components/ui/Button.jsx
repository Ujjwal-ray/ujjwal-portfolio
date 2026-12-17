import { cn } from "../../lib/utils.js";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300";

const variants = {
  primary:
    "bg-linear-to-r from-volt to-violet text-white shadow-[0_12px_32px_-12px_rgba(77,124,255,0.9)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(157,107,255,0.95)]",
  ghost: "glass text-fg hover:-translate-y-0.5 hover:border-volt/60 hover:bg-white/[0.07]",
  light: "bg-polaroid text-ink hover:-translate-y-0.5 hover:bg-white",
  outline: "border border-pen/20 text-pen hover:border-pen hover:bg-pen hover:text-polaroid",
  disabled: "border border-white/10 text-faint cursor-not-allowed",
};

/**
 * A link that looks like a button.
 * - external: opens in a new tab
 * - no href: renders as an inactive pill (e.g. "Demo soon")
 */
export default function Button({
  href,
  variant = "primary",
  icon: Icon,
  iconPosition = "end",
  external = false,
  className,
  children,
  ...rest
}) {
  const icon = Icon ? (
    <Icon
      className={cn(
        "size-4 shrink-0 transition-transform duration-300",
        iconPosition === "end" && "group-hover:translate-x-0.5",
      )}
      aria-hidden="true"
    />
  ) : null;

  if (!href) {
    return (
      <span aria-disabled="true" className={cn(base, variants.disabled, "px-5 py-3", className)} {...rest}>
        {iconPosition === "start" && icon}
        {children}
        {iconPosition === "end" && icon}
      </span>
    );
  }

  return (
    <a
      href={href}
      className={cn(base, variants[variant], className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...rest}
    >
      {iconPosition === "start" && icon}
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      {iconPosition === "end" && icon}
    </a>
  );
}
