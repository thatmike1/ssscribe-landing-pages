import { SECTION_IDS } from "@/lib/site";
import { NAMED_LANGUAGES, TOTAL_LANGUAGES } from "@/lib/transcripts";
import { Eyebrow, Section, SectionHeading, StickerPill } from "./primitives";
import { Reveal } from "./reveal";

/**
 * full-bleed yolk band — the mid-page color beat between the dark
 * storyboard and the pale pricing section.
 */
export function LanguagesSection() {
    return (
        <Section
            id={SECTION_IDS.languages}
            label="supported languages"
            style={{
                padding: "var(--pad-y-md) var(--pad-x)",
                background: "var(--accent-2)",
                borderTop: "2px solid var(--ink)",
                borderBottom: "2px solid var(--ink)",
            }}
        >
            <Reveal>
                <Eyebrow tone="muted" style={{ color: "var(--ink)", opacity: 0.65 }}>
                    47 languages · and counting
                </Eyebrow>
                <SectionHeading style={{ margin: "0 0 28px" }}>
                    yes, it hears yoursss.
                </SectionHeading>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {NAMED_LANGUAGES.map((language) => (
                        <StickerPill key={language} className="lang-pill" style={{ fontSize: 14 }}>
                            {language}
                        </StickerPill>
                    ))}
                    {/* a caption, not a pill: nothing opens, so it must not look
                        like a "show more" button. */}
                    <span style={{ alignSelf: "center", fontWeight: 700, padding: "0 6px" }}>
                        + {TOTAL_LANGUAGES - NAMED_LANGUAGES.length} more
                    </span>
                </div>
            </Reveal>
        </Section>
    );
}
