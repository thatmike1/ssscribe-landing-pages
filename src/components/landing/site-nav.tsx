import { track } from "@vercel/analytics";
import { trackCtaClick } from "@/lib/analytics";
import { SECTION_LINKS } from "@/lib/site";
import { BrandLockup } from "./brand-lockup";
import { BrandLink } from "./primitives";
import type { ProductConfig } from "./types";

/** a white pill that floats over every colour field, so it never needs a ground of its own. */
export function SiteNav({ product }: { product: ProductConfig }) {
    return (
        <nav className="site-nav">
            <BrandLockup product={product} />
            <div className="nav-links">
                {SECTION_LINKS.map(({ label, href }) => (
                    <a key={href} className="nav-link" href={href}>
                        {label}
                    </a>
                ))}
                <BrandLink
                    size="nav"
                    href={product.botUrl}
                    onClick={() => {
                        trackCtaClick("nav");
                        track("cta_click", {
                            location: "nav",
                            action: "add",
                            product: product.name,
                        });
                    }}
                >
                    <span className="cta-full">add to {product.platform} →</span>
                    <span className="cta-short">add →</span>
                </BrandLink>
            </div>
        </nav>
    );
}
