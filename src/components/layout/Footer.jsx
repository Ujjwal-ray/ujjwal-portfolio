import { ArrowUp } from "lucide-react";
import SocialIcons from "../ui/SocialIcons.jsx";
import { SparkleRow } from "../ui/Glyphs.jsx";
import { profile } from "../../data/portfolio.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-paper/60">
      <div className="container-x py-14 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-wide text-[clamp(2.5rem,7vw,4.5rem)] uppercase">{profile.name}</p>
            <p className="mt-4 flex items-center gap-3 text-muted">
              <SparkleRow className="text-sm" />
              {profile.headline} {profile.headlineAccent}
            </p>
          </div>
          <SocialIcons />
        </div>

        <div className="mt-12 flex flex-col-reverse items-start gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-faint">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-3 rounded-full font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
          >
            Back to top
            <span className="glass grid size-10 place-items-center rounded-full transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-volt/60">
              <ArrowUp className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
