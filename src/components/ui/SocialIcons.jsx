import { socialLinks } from "../../lib/socialLinks.js";
import { cn } from "../../lib/utils.js";

/** A row of round icon buttons: email, LinkedIn, GitHub, Instagram. */
export default function SocialIcons({ className }) {
  return (
    <ul className={cn("flex items-center gap-2.5", className)}>
      {socialLinks.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={external ? `${label} (opens in a new tab)` : label}
            title={label}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className="glass grid size-11 place-items-center rounded-full text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-volt/60 hover:text-fg"
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
