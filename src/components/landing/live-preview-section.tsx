import { ChatPreview } from "@/components/chat-preview";
import { CheckList, Eyebrow, Section, SectionHeading } from "./primitives";
import { Reveal } from "./reveal";
import type { ProductConfig } from "./types";

const PREVIEW_BULLETS = [
    "auto language detection — no setup",
    "clean text with real punctuation",
    "ai tl;dr for the 6-minute voice notes",
    "owns up when a note was hard to hear",
] as const;

export function LivePreviewSection({ product }: { product: ProductConfig }) {
    return (
        <Section
            label="live demo"
            style={{ padding: "var(--pad-y-md) var(--pad-x) var(--pad-y-lg)" }}
        >
            <div className="preview-grid">
                <Reveal>
                    <Eyebrow>live preview · pick a flag</Eyebrow>
                    <SectionHeading style={{ margin: "0 0 18px" }}>
                        try it in <span style={{ color: "var(--accent)" }}>your</span> language.
                    </SectionHeading>
                    <p
                        style={{
                            color: "var(--muted)",
                            fontSize: "clamp(17px, 1.2vw, 20px)",
                            lineHeight: 1.5,
                            maxWidth: 620,
                            margin: "0 0 20px",
                            fontWeight: 500,
                        }}
                    >
                        pick any flag in the chat and the conversation updates live — voice note in,
                        transcript plus tl;dr out. exactly how it works inside {product.platform}.
                    </p>
                    <CheckList
                        items={PREVIEW_BULLETS}
                        marker="filled"
                        style={{ fontWeight: 600, fontSize: 16 }}
                    />
                </Reveal>
                <Reveal delay={120}>
                    <ChatPreview app={product.app} />
                </Reveal>
            </div>
        </Section>
    );
}
