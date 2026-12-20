import { GlassNav } from "./glass-nav";
import { createRoot } from "react-dom/client";
import { GlassButton } from "./components/liquid-glass/glass-button";
import "./glass.css";
const nav = document.querySelector<HTMLElement>(".nav-links");
if (nav) { const links = Array.from(nav.querySelectorAll("a")).map(a => ({ href: a.getAttribute("href") || "#", label: a.textContent?.trim() || "" })); createRoot(nav).render(<GlassNav links={links} />); }
document.querySelectorAll<HTMLAnchorElement>(".social-links a, a.inline-link, .card-copy > a").forEach(a => { const href = a.getAttribute("href") || "#"; const label = a.textContent?.trim() || ""; const icon = a.querySelector("i")?.className; const title = a.getAttribute("title") || undefined; const ariaLabel = a.getAttribute("aria-label") || undefined; const target = a.getAttribute("target") || undefined; const rel = a.getAttribute("rel") || undefined; const mount = document.createElement("span"); mount.className = "glass-action-mount"; a.replaceWith(mount); createRoot(mount).render(<GlassButton asChild size="sm"><a className={label ? "glass-action" : "glass-action glass-action-icon"} href={href} title={title} aria-label={ariaLabel} target={target} rel={rel}>{label}{icon && <i className={icon} aria-hidden="true" />}</a></GlassButton>); });
import { GlassBadge } from "./components/liquid-glass/glass-badge";
import { createElement } from "react";
document.querySelectorAll<HTMLElement>(".news-row .date").forEach(date => (date.classList.add("glass-date"), createRoot(date).render(createElement(GlassBadge, null, date.textContent?.trim() || ""))));