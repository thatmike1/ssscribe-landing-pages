import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from "react";
import { WaveEdge } from "./wave-edge";

/**
 * the app's outermost element. `themeClass` scopes the theme to this subtree;
 * the same class is authored on <html> in `index.html` so the document ground
 * behind this div (first paint, overscroll gutters) matches. keep the two in
 * sync when adding a product.
 */
export function PageShell({ themeClass, children }: { themeClass: string; children: ReactNode }) {
    return <div className={`page-shell ${themeClass}`}>{children}</div>;
}

/** the page's colour fields. each one sets its own ground, text and accent. */
export type Ground = "yolk" | "blue" | "ink" | "tongue" | "belly";

/**
 * a full-bleed colour field. `label` names the landmark for assistive tech: a
 * bare <section> is not a region at all without one. `wave` stands the voice
 * waveform on the section's top edge, reaching into the section above.
 */
export function Section({
    children,
    id,
    label,
    ground,
    wave,
    as: Tag = "section",
    className,
}: {
    children: ReactNode;
    id?: string;
    label?: string;
    ground: Ground;
    wave?: { level: number; seed: number; swell?: boolean };
    as?: "section" | "footer";
    className?: string;
}) {
    return (
        <Tag
            id={id}
            aria-label={label}
            className={["field", `ground-${ground}`, className].filter(Boolean).join(" ")}
        >
            {wave && <WaveEdge {...wave} />}
            {children}
        </Tag>
    );
}

export function Eyebrow({ children }: { children: ReactNode }) {
    return <div className="eyebrow">{children}</div>;
}

export function SectionHeading({
    children,
    size = "section",
    as: Tag = "h2",
    label,
}: {
    children: ReactNode;
    size?: "hero" | "section" | "cta";
    as?: "h1" | "h2";
    label?: string;
}) {
    return (
        <Tag aria-label={label} className={`heading heading-${size}`}>
            {children}
        </Tag>
    );
}

/** the call to action. external hrefs open in a new tab. */
export function BrandLink({
    size = "default",
    children,
    href,
    ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "style"> & {
    size?: "nav" | "default";
    href: string;
}) {
    const external = /^https?:/.test(href);

    return (
        <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
            {...props}
            className={`cta-btn cta-${size}`}
        >
            {children}
        </a>
    );
}

export function CheckList({ items }: { items: readonly string[] }) {
    return (
        <ul className="check-list">
            {items.map((item, i) => (
                <li key={item} style={{ "--i": i } as CSSProperties}>
                    <span className="check-mark">✓</span>
                    {item}
                </li>
            ))}
        </ul>
    );
}
