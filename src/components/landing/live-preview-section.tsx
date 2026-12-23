import { ChatPreview } from "@/components/chat-preview";
import { Marquee } from "./marquee";
import { CheckList, Eyebrow, Section, SectionHeading } from "./primitives";
import { Reveal } from "./reveal";
import type { ProductConfig } from "./types";

const PREVIEW_BULLETS = [
    "auto language detection — no setup",
    "clean text with real punctuation",
    "ai tl;dr for the 6-minute voice notes",
    "owns up when a note was hard to hear",
] as const;

/** the ticker is this section's first line: the hero's waveform stands on it. */
export function LivePreviewSection({ product }: { product: ProductConfig }) {
    return (
        <Section
            label="live demo"
            ground="blue"
            wave={{ level: 1, seed: 2.4, swell: true }}
            className="preview"
        >
            <Marquee />
            <div className="preview-grid">
                <Reveal>
                    <Eyebrow>live preview · pick a flag</Eyebrow>
                    <SectionHeading>
                        try it in <span className="lit">your</span> language.
                    </SectionHeading>
                    <p className="lede">
                        pick any flag in the chat and the conversation updates live — voice note in,
                        transcript plus tl;dr out. exactly how it works inside {product.platform}.
                    </p>
                    <CheckList items={PREVIEW_BULLETS} />
                </Reveal>
                <ChatPreview app={product.app} />
            </div>
        </Section>
    );
}
