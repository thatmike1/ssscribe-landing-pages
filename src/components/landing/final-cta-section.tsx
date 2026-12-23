import { track } from "@vercel/analytics";
import { trackCtaClick } from "@/lib/analytics";
import { Snake } from "@/components/snake";
import { BrandLink, Eyebrow, Section, SectionHeading } from "./primitives";
import type { ProductConfig } from "./types";

export function FinalCtaSection({ product }: { product: ProductConfig }) {
    return (
        <Section
            label="get started"
            ground="yolk"
            wave={{ level: 0.26, seed: 9.1 }}
            className="final"
        >
            <Eyebrow>ten seconds, then done</Eyebrow>
            {/* the snake IS the first s of "sssold?" — its body is already
                    an s-curve, so it reads as a letter while staying a mascot.
                    sized against the heading's em so it scales with the clamp. */}
            <SectionHeading size="cta">
                okay,{" "}
                <span
                    style={{
                        color: "var(--accent-strong)",
                        whiteSpace: "nowrap",
                        display: "inline-flex",
                        alignItems: "baseline",
                    }}
                >
                    <span
                        style={{
                            position: "relative",
                            display: "inline-block",
                            width: "0.72em",
                            height: "1em",
                            margin: "0 0.03em",
                            transform: "translateY(0.12em)",
                        }}
                    >
                        {/* the square svg canvas has transparent side
                                margins; oversizing and centering it makes the
                                drawn snake fill the narrow letter slot. */}
                        <span
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: "50%",
                                transform: "translate(-50%, -53%)",
                                width: "1.14em",
                                height: "1.14em",
                            }}
                        >
                            {/* the poke button's name doubles as the letter
                                    it replaces — without it the heading's
                                    accessible name reads "okay, ssold?". */}
                            <Snake
                                size="100%"
                                variant={product.variant}
                                motion="calm"
                                poke
                                pokeLabel="s"
                                className="snake-letter"
                            />
                        </span>
                    </span>
                    ssold?
                </span>
            </SectionHeading>
            <p className="lede">
                free to try, ten seconds to add, works in the chat app you've already got open.
            </p>
            <BrandLink
                href={product.botUrl}
                onClick={() => {
                    trackCtaClick("final-cta");
                    track("cta_click", {
                        location: "final",
                        action: "add",
                        product: product.name,
                    });
                }}
            >
                add {product.name} to {product.platform} →
            </BrandLink>
            <div className="final-note">no signup · no app · just forward</div>
        </Section>
    );
}
