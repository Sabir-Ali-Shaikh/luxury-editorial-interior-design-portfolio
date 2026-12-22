import { ArrowRight } from "lucide-react";

export function NavbarCTA() {
  return (
    <a
      href="#contact"
      className="group hidden items-center gap-2 border border-gold bg-charcoal/50 px-5 py-2 text-[0.64rem] font-medium uppercase tracking-[0.18em] text-ivory transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gold hover:text-charcoal lg:inline-flex"
    >
      <span>Start a Project</span>
      <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </a>
  );
}
