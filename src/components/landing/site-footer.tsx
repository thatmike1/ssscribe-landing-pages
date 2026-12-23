import { analyticsEnabled } from "@/lib/analytics";
import { CONTACT_URL, PRIVACY_URL, SECTION_LINKS, SOURCE_URL, TERMS_URL } from "@/lib/site";
import { BrandLockup } from "./brand-lockup";
import { labelStyle } from "./styles";
import type { ProductConfig } from "./types";

/**
 * every entry here resolves. an earlier list also named a changelog and two
 * unbuilt sibling products, which were cut rather than left as text that looks
 * like a link and isn't.
 */
const FOOTER_COLUMNS = [
    { heading: "product", links: SECTION_LINKS },
    {
        heading: "the rest",
        links: [
            { label: "terms", href: TERMS_URL },
            { label: "privacy", href: PRIVACY_URL },
            { label: "source on github", href: SOURCE_URL },
            { label: "contact", href: CONTACT_URL },
        ],
    },
] as const;

export function SiteFooter({ product }: { product: ProductConfig }) {
    return (
        <footer
            style={{
                padding: "var(--pad-y-sm) var(--pad-x) clamp(24px, 4vw, 32px)",
                background: "var(--ink)",
                color: "var(--bg)",
            }}
        >
            <div
                className="footer-grid"
                style={{
                    paddingBottom: 28,
                    borderBottom: "1px solid rgba(255,255,255,0.15)",
                }}
            >
                <div>
                    <div style={{ marginBottom: 12 }}>
                        <BrandLockup
                            product={product}
                            color="var(--bg)"
                            iconBg="var(--bg)"
                            size={22}
                        />
                    </div>
                    <div
                        style={{
                            fontSize: 13,
                            color: "rgba(255,255,255,0.6)",
                            fontWeight: 500,
                            maxWidth: 280,
                            lineHeight: 1.5,
                        }}
                    >
                        voice notes, readable. made by one person who got too many of them.
                    </div>
                    {/*
                     * the site's own analytics, as opposed to the bot's data, which the
                     * linked privacy page covers. gated on the same key as the analytics themselves — a build
                     * without one collects nothing, so it must not say otherwise.
                     */}
                    {analyticsEnabled && (
                        <div
                            style={{
                                marginTop: 10,
                                fontSize: 13,
                                color: "rgba(255,255,255,0.6)",
                                fontWeight: 500,
                                maxWidth: 280,
                                lineHeight: 1.5,
                            }}
                        >
                            anonymous usage analytics via posthog eu — no cookies, no session
                            recording.
                        </div>
                    )}
                </div>
                {FOOTER_COLUMNS.map(({ heading, links }) => (
                    <div key={heading}>
                        <h3
                            style={{
                                ...labelStyle,
                                fontSize: 11,
                                color: "var(--accent)",
                                margin: "0 0 8px",
                            }}
                        >
                            {heading}
                        </h3>
                        <ul
                            style={{
                                listStyle: "none",
                                padding: 0,
                                margin: 0,
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            {links.map(({ label, href }) => {
                                const external = /^https?:/.test(href);
                                return (
                                    <li key={href}>
                                        <a
                                            className="footer-link"
                                            href={href}
                                            {...(external
                                                ? { target: "_blank", rel: "noopener noreferrer" }
                                                : null)}
                                            style={{
                                                fontSize: 14,
                                                fontWeight: 500,
                                            }}
                                        >
                                            {label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>
            <div
                style={{
                    paddingTop: 20,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)",
                    fontFamily: "var(--font-mono)",
                }}
            >
                <div>© 2026 {product.name} · ssstill hissing</div>
                <div>v3.0</div>
            </div>
        </footer>
    );
}
