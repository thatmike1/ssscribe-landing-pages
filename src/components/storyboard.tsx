import type { ReactNode } from "react";
import { SECTION_IDS } from "@/lib/site";
import { Eyebrow, SectionHeading } from "./landing/primitives";
import { Reveal } from "./landing/reveal";
import { displayFace } from "./landing/styles";
import { SnakeIcon } from "./snake";
import { VoiceWaveform } from "./voice-waveform";

type App = "messenger" | "whatsapp";

/* mockup type. the panels are small pictures of a chat, but they are pictures
 * people read, so nothing in them goes under 11px at any width. */
const MOCK_TEXT = 13; // bubble text, chips, transcript lines
const MOCK_META = 11; // "typing…", detected-language line, micro-eyebrows

/**
 * one numbered block: title, mockup panel, caption. on desktop the three parts
 * sit on rows shared by all three blocks (subgrid, see .story-block), so the
 * panels are the same height and the captions start on the same line.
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
        <Reveal className="story-block" delay={(index - 1) * 90}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span
                    style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 13,
                        color: "var(--accent)",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                    }}
                >
                    0{index}
                </span>
                <h3
                    style={{
                        ...displayFace,
                        fontSize: 26,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.1,
                        margin: 0,
                    }}
                >
                    {title}
                </h3>
            </div>
            <div className="story-panel">{children}</div>
            <div style={{ fontSize: 15, color: "rgba(255,255,255,0.72)", lineHeight: 1.5 }}>
                {caption}
            </div>
        </Reveal>
    );
}

export function Storyboard({ app, name }: { app: App; name: string }) {
    const isWA = app === "whatsapp";
    const userBubble = isWA ? "#d9fdd3" : "#0084ff";
    const userText = isWA ? "#111" : "white";
    const waveColor = isWA ? "#666" : "white";
    const variant = isWA ? "green" : "blue";

    return (
        <section
            id={SECTION_IDS.howItWorks}
            aria-label="how it works"
            style={{
                padding: "var(--pad-y-md) var(--pad-x)",
                background: "var(--ink)",
                color: "var(--bg)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            <Eyebrow tone="accent">how it worksss · 8 seconds</Eyebrow>
            <SectionHeading style={{ marginBottom: "clamp(20px, 3vw, 32px)" }}>
                forward. wait. <span style={{ color: "var(--accent)" }}>read.</span>
            </SectionHeading>
            <div className="story-grid">
                <Step
                    index={1}
                    title="forward"
                    caption={`long-press any voice note, hit forward, pick ${name}.`}
                >
                    <div
                        style={{
                            alignSelf: "flex-end",
                            background: userBubble,
                            color: userText,
                            borderRadius: 18,
                            padding: "10px 14px",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            fontSize: MOCK_TEXT,
                        }}
                    >
                        <span
                            style={{
                                width: 26,
                                height: 26,
                                borderRadius: 999,
                                background: isWA ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.25)",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 11,
                            }}
                        >
                            ▶
                        </span>
                        <VoiceWaveform width={96} height={18} bars={16} color={waveColor} />
                        <span>0:34</span>
                    </div>
                    <div
                        style={{
                            alignSelf: "flex-end",
                            display: "flex",
                            gap: 6,
                            fontSize: MOCK_TEXT,
                            fontWeight: 600,
                        }}
                    >
                        <span
                            style={{
                                background: "rgba(255,255,255,0.1)",
                                color: "rgba(255,255,255,0.7)",
                                borderRadius: 999,
                                padding: "6px 14px",
                            }}
                        >
                            reply
                        </span>
                        <span
                            style={{
                                background: "var(--accent-2)",
                                color: "var(--ink)",
                                borderRadius: 999,
                                padding: "6px 14px",
                            }}
                        >
                            forward →
                        </span>
                    </div>
                </Step>

                <Step index={2} title="wait" caption="auto-detects the language. about 3 seconds.">
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            paddingBottom: 12,
                            borderBottom: "1px solid rgba(255,255,255,0.12)",
                        }}
                    >
                        <SnakeIcon size={30} variant={variant} />
                        <span style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{name}</span>
                        <span
                            style={{
                                marginLeft: "auto",
                                fontSize: MOCK_META,
                                color: "rgba(255,255,255,0.65)",
                                fontFamily: "var(--font-mono)",
                            }}
                        >
                            typing…
                        </span>
                    </div>
                    <div
                        style={{
                            alignSelf: "flex-start",
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            background: "rgba(255,255,255,0.1)",
                            borderRadius: 999,
                            padding: "13px 16px",
                        }}
                    >
                        {[0, 0.15, 0.3].map((d) => (
                            <span
                                key={d}
                                style={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: 999,
                                    background: "var(--accent)",
                                    animation: `typing-dot 1.2s ease-in-out ${d}s infinite`,
                                }}
                            />
                        ))}
                    </div>
                    <div
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: MOCK_META,
                            color: "var(--accent)",
                            letterSpacing: "0.05em",
                        }}
                    >
                        detected · pt-BR
                    </div>
                </Step>

                <Step
                    index={3}
                    title="read"
                    caption="clean transcript plus a tl;dr. /translate if you need it."
                >
                    <MockReply background="#fff" label="🇧🇷 Português">
                        oi! só pra te avisar que o voo atrasou uma hora…
                    </MockReply>
                    <MockReply background="var(--accent)" label="tl;dr" bold>
                        flight delayed an hour — arriving ~9:30.
                    </MockReply>
                </Step>
            </div>
        </section>
    );
}

function MockReply({
    background,
    label,
    bold = false,
    children,
}: {
    background: string;
    label: string;
    bold?: boolean;
    children: ReactNode;
}) {
    return (
        <div
            style={{
                background,
                borderRadius: 14,
                padding: "10px 14px",
                fontSize: MOCK_TEXT,
                fontWeight: bold ? 600 : 500,
                color: "var(--ink)",
                lineHeight: 1.4,
            }}
        >
            <div
                style={{
                    fontSize: MOCK_META,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    marginBottom: 2,
                }}
            >
                {label}
            </div>
            {children}
        </div>
    );
}
