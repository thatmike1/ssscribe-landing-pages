import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { track } from "@vercel/analytics";
import { trackCtaClick } from "@/lib/analytics";
import { SnakeIdle } from "@/components/snake";
import { BrandLink, Section, SectionHeading } from "./primitives";
import type { ProductConfig } from "./types";

export function HeroSection({ product }: { product: ProductConfig }) {
    const copyRef = useRef<HTMLDivElement>(null);
    const artRef = useRef<HTMLDivElement>(null);

    // entrance: the snake comes up out of the waveform while the copy lands.
    // layout effect, so the start state is set before the first paint: a plain
    // effect let the finished hero show for a frame and then blink out.
    useLayoutEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const tweens = [
            gsap.from(copyRef.current!.children, {
                opacity: 0,
                y: 34,
                duration: 0.7,
                ease: "power3.out",
                stagger: 0.07,
                clearProps: "opacity,transform",
            }),
            gsap.from(artRef.current, {
                yPercent: 70,
                rotation: 9,
                opacity: 0,
                duration: 1,
                delay: 0.1,
                ease: "back.out(1.3)",
                clearProps: "opacity,transform",
            }),
        ];
        return () => tweens.forEach((t) => t.kill());
    }, []);

    return (
        <Section ground="yolk" className="hero">
            <div ref={copyRef} className="hero-copy">
                <span className="hero-badge">
                    <span className="hero-badge-dot" />
                    hears 47 languagesss fluently
                </span>

                {/* the label keeps the word whole for screen readers; the three
                    letters are split only so they can slither. */}
                <SectionHeading as="h1" size="hero" label="voice notes, sssuddenly readable.">
                    voice notes,
                    <br />
                    <span className="hero-hiss">
                        {[0, 1, 2].map((i) => (
                            <span key={i} style={{ "--i": i } as CSSProperties}>
                                s
                            </span>
                        ))}
                        uddenly
                    </span>
                    <br />
                    readable.
                </SectionHeading>

                <p className="lede">
                    forward any voice message to our {product.platform} bot. get a clean transcript
                    — plus a tl;dr — in seconds. works in every language, not just english.
                </p>

                <div className="hero-action">
                    <BrandLink
                        href={product.botUrl}
                        onClick={() => {
                            trackCtaClick("hero");
                            track("cta_click", {
                                location: "hero",
                                action: "add",
                                product: product.name,
                            });
                        }}
                    >
                        add to {product.platform} — free →
                    </BrandLink>
                    <span>no sign-up. no app. just forward.</span>
                </div>
            </div>

            <div ref={artRef} className="hero-art">
                <SnakeIdle size="100%" variant={product.variant} />
                {/* sits inside the snake's hit box, so it lets the click through. */}
                <span className="hero-psst">psst — poke me</span>
            </div>
        </Section>
    );
}
