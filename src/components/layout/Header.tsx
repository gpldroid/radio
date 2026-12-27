import type { ReactNode } from "react";
import { Radio, SlidersHorizontal, ChevronDown } from "lucide-react";

type HeaderProps = { base?: string; children?: ReactNode };

export default function Header({ base = "./", children }: HeaderProps) {
  return (
    <header className="topbar">
      <a className="brand-mark" href={base} aria-label="Radio Wave home">
        <span className="brand-emblem"><Radio size={21} strokeWidth={2.1} /></span>
        <span className="brand-name">RADIO<span>WAVE</span></span>
      </a>
      <a className="header-genres-link" href={base + "genres/"}>Music genres</a>
      {children ?? (
        <a className="explore-trigger" href={base + "#explore"}>
          <SlidersHorizontal size={17} /><span>Explore stations</span><ChevronDown size={15} />
        </a>
      )}
    </header>
  );
}