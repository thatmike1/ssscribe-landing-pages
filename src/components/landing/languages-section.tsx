import type { CSSProperties } from "react";
import { SECTION_IDS } from "@/lib/site";
import { NAMED_LANGUAGES, TOTAL_LANGUAGES } from "@/lib/transcripts";
import { Eyebrow, Section, SectionHeading } from "./primitives";
import { Reveal } from "./reveal";

/**
 * a wall of names, set as text because nothing here opens. they fill in one
 * after another when the wall scrolls in, the way a transcript would.
 */
export function LanguagesSection() {
    return (
        <Section
            id={SECTION_IDS.languages}
            label="supported languages"
            ground="tongue"
            wave={{ level: 0.55, seed: 5.2 }}
        >
            <Eyebrow>47 languages · and counting</Eyebrow>
            <SectionHeading>yes, it hears yoursss.</SectionHeading>
            <Reveal className="lang-wall">
                {NAMED_LANGUAGES.map((language, i) => {
                    const [flag, ...name] = language.split(" ");
                    return (
                        <span key={language} style={{ "--i": i } as CSSProperties}>
                            <span className="lang-flag">{flag}</span> <bdi>{name.join(" ")}</bdi>
                        </span>
                    );
                })}
                <span
                    className="lang-more"
                    style={{ "--i": NAMED_LANGUAGES.length } as CSSProperties}
                >
                    + {TOTAL_LANGUAGES - NAMED_LANGUAGES.length} more
                </span>
            </Reveal>
        </Section>
    );
}
