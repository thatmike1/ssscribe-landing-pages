import type { ReactNode } from "react";
import { SECTION_IDS } from "@/lib/site";
import { Eyebrow, Section, SectionHeading } from "./landing/primitives";
import { Reveal } from "./landing/reveal";
import { SnakeIcon } from "./snake";
import { VoiceWaveform } from "./voice-waveform";

type App = "messenger" | "whatsapp";

/**
 * one step of the way down: title, a coloured panel holding the chat moment,
 * caption. on desktop each step starts lower than the last (see .story-grid).
 */
function Step({
    index,
    title,
    caption,
    children,
}: {
    index: number;
    title: string;
    caption: string;
    children: ReactNode;
}) {
    return (
        <Reveal className={`story-step story-step-${index}`}>
            <div className="story-title">
                <span>0{index}</span>
                <h3>{title}</h3>
            </div>
            <div className="story-panel">{children}</div>
            <p>{caption}</p>
        </Reveal>
    );
}

export function Storyboard({ app, name }: { app: App; name: string }) {
    const variant = app === "whatsapp" ? "green" : "blue";

    return (
        <Section
            id={SECTION_IDS.howItWorks}
            label="how it works"
            ground="ink"
            wave={{ level: 0.75, seed: 4.1 }}
        >
            <Eyebrow>how it worksss · 8 seconds</Eyebrow>
            <SectionHeading>
                forward. wait. <span className="lit">read.</span>
            </SectionHeading>
            <div className="story-grid">
                <Step
                    index={1}
                    title="forward"
                    caption={`long-press any voice note, hit forward, pick ${name}.`}
                >
                    <div className="mock-voice">
                        <span className="play-dot">▶</span>
                        <VoiceWaveform width={96} height={18} bars={16} className="mock-wave" />
                        <span>0:34</span>
                    </div>
                    <div className="mock-actions">
                        <span>reply</span>
                        <span>forward →</span>
                    </div>
                </Step>

                <Step index={2} title="wait" caption="auto-detects the language. about 3 seconds.">
                    <div className="mock-who">
                        <SnakeIcon size="2.4em" variant={variant} bg="#fff" />
                        <strong>{name}</strong>
                        <span>typing…</span>
                    </div>
                    <div className="mock-typing">
                        <span />
                        <span />
                        <span />
                    </div>
                    <div className="mock-detected">detected · pt-BR</div>
                </Step>

                <Step
                    index={3}
                    title="read"
                    caption="clean transcript plus a tl;dr. /translate if you need it."
                >
                    <div className="mock-reply">
                        <div className="bubble-label">🇧🇷 Português</div>
                        oi! só pra te avisar que o voo atrasou uma hora…
                    </div>
                    <div className="mock-reply mock-tldr">
                        <div className="bubble-label">tl;dr</div>
                        flight delayed an hour — arriving ~9:30.
                    </div>
                </Step>
            </div>
        </Section>
    );
}
