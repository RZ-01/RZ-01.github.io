import { useState } from "react";
import { GlassLens } from "./components/liquid-glass/glass-lens";

type NavLink = { href: string; label: string };

export function GlassNav({ links }: { links: NavLink[] }) {
    const [active, setActive] = useState<string | null>(links[0]?.href ?? null);
    return <div className="nav-track" data-glass-host="">
        <GlassLens value={active} orientation="horizontal" />
        {links.map(({ href, label }) => <a key={href} href={href} data-glass-option="" onPointerEnter={(e) => { if (e.pointerType !== "touch") setActive(href); }} onFocus={() => setActive(href)}>
            {active === href && <span aria-hidden="true" data-glass-highlight="" className="nav-highlight" />}
            <span className="nav-label">{label}</span>

        </a>)}
        </div>;
}