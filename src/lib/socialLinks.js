import { Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "../components/ui/BrandIcons.jsx";
import { socials } from "../data/portfolio.js";
import { prettyUrl } from "./utils.js";

/** Your contact links, in the order they appear on the site. Empty ones are hidden. */
export const socialLinks = [
  socials.email && { label: "Email", href: `mailto:${socials.email}`, display: socials.email, icon: Mail },
  socials.linkedin && {
    label: "LinkedIn",
    href: socials.linkedin,
    display: prettyUrl(socials.linkedin),
    icon: LinkedinIcon,
    external: true,
  },
  socials.github && {
    label: "GitHub",
    href: socials.github,
    display: `@${prettyUrl(socials.github)}`,
    icon: GithubIcon,
    external: true,
  },
  socials.instagram && {
    label: "Instagram",
    href: socials.instagram,
    display: `@${prettyUrl(socials.instagram)}`,
    icon: InstagramIcon,
    external: true,
  },
].filter(Boolean);
