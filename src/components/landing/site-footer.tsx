import { analyticsEnabled } from "@/lib/analytics";
import { CONTACT_URL, PRIVACY_URL, SECTION_LINKS, SOURCE_URL, TERMS_URL } from "@/lib/site";
import { BrandLockup } from "./brand-lockup";
import { Section } from "./primitives";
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
        <Section as="footer" ground="ink" wave={{ level: 0.13, seed: 3.3 }} className="site-footer">
            <div className="footer-grid">
                <div className="footer-brand">
                    <BrandLockup product={product} color="#fff" iconBg="#fff" />
                    <p>voice notes, readable. made by one person who got too many of them.</p>
                    {/*
                     * the site's own analytics, as opposed to the bot's data, which the
                     * linked privacy page covers. gated on the same key as the analytics
                     * themselves: a build without one collects nothing, so it must not say
                     * otherwise.
                     */}
                    {analyticsEnabled && (
                        <p>
                            anonymous usage analytics via posthog eu — no cookies, no session
                            recording.
                        </p>
                    )}
                </div>
                {FOOTER_COLUMNS.map(({ heading, links }) => (
                    <div key={heading}>
                        <h3>{heading}</h3>
                        <ul>
                            {links.map(({ label, href }) => (
                                <li key={href}>
                                    <a
                                        className="footer-link"
                                        href={href}
                                        {...(/^https?:/.test(href)
                                            ? { target: "_blank", rel: "noopener noreferrer" }
                                            : null)}
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="footer-end">
                <div>© 2026 {product.name} · ssstill hissing</div>
                <div>v3.0</div>
            </div>
        </Section>
    );
}
