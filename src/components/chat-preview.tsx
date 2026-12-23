import { useState } from "react";
import type { ReactNode } from "react";
import { TRANSCRIPT_SAMPLES } from "@/lib/transcripts";
import { INK_BORDER } from "./landing/styles";
import { SnakeIcon } from "./snake";
import { VoiceWaveform } from "./voice-waveform";

/**
 * the live preview card. clicking a language pill replays the conversation in
 * that language: the waveform redraws, then the transcript and the tl;dr land
 * one after the other. every sample is laid out at once in the same grid cell
 * (see .chat-stack), so the card is always as tall as its longest one and
 * picking a language never moves the page. messenger theme uses the blue
 * user-bubble; whatsscribe (later) flips to green.
 */
export function ChatPreview({ app = "messenger" }: { app?: "messenger" | "whatsapp" }) {
    const [lang, setLang] = useState<string>("Português");
    const sample = TRANSCRIPT_SAMPLES[lang];

    const isWA = app === "whatsapp";
    const userBubbleBg = isWA ? "#d9fdd3" : "#0084ff";
    const userTextColor = isWA ? "#111" : "white";
    const chatBg = isWA ? "#efeae2" : "#f5f7fb";
    const variant = isWA ? "green" : "blue";

    return (
        <div
            style={{
                background: chatBg,
                borderRadius: 22,
                padding: 18,
                border: INK_BORDER,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                fontFamily: "system-ui, -apple-system, sans-serif",
                boxShadow: "6px 6px 0 var(--ink)",
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    paddingBottom: 10,
                    borderBottom: "1px solid rgba(0,0,0,0.08)",
                }}
            >
                <SnakeIcon size={38} variant={variant} reply={lang} />
                <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "#1a1a1a" }}>
                        {isWA ? "whatsscribe" : "messscribe"}
                    </div>
                    <div style={{ fontSize: 11, color: "#65676b" }}>
                        {isWA ? "online" : "Active now"}
                    </div>
                </div>
                <div style={{ marginLeft: "auto", fontSize: 11, color: "#65676b" }}>●●●</div>
            </div>

            <div style={{ alignSelf: "flex-end", maxWidth: "78%" }}>
                <div
                    style={{
                        fontSize: 11,
                        color: "#65676b",
                        textAlign: "right",
                        marginBottom: 4,
                    }}
                >
                    Forwarded · voice · {sample.duration} · {sample.flag}
                </div>
                <div
                    style={{
                        background: userBubbleBg,
                        color: userTextColor,
                        borderRadius: 18,
                        padding: "10px 14px",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        minWidth: 190,
                        border: isWA ? "1px solid rgba(0,0,0,0.05)" : "none",
                    }}
                >
                    <span
                        style={{
                            width: 28,
                            height: 28,
                            borderRadius: 999,
                            background: isWA ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.2)",
                            flexShrink: 0,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                        }}
                    >
                        ▶
                    </span>
                    {/* keyed so a new pick remounts it and the bars redraw. */}
                    <VoiceWaveform
                        key={lang}
                        width={120}
                        height={20}
                        color={isWA ? "#666" : "white"}
                        className="wave-draw"
                    />
                    <span style={{ fontSize: 11 }}>{sample.duration}</span>
                </div>
            </div>

            {/* announced as one unit when a chip is picked; the idle samples are
                visibility:hidden, so they hold the height and say nothing. */}
            <div className="chat-stack" aria-live="polite">
                {Object.entries(TRANSCRIPT_SAMPLES).map(([name, s]) => (
                    <div key={name} className="chat-reply" data-active={name === lang || undefined}>
                        <div
                            className="chat-bubble"
                            style={{
                                background: "#fff",
                                padding: "12px 14px",
                                fontSize: 14,
                                color: "#1a1a1a",
                                lineHeight: 1.5,
                            }}
                        >
                            <BubbleLabel>
                                {s.flag} <bdi lang={s.lang}>{name}</bdi>
                            </BubbleLabel>
                            <div lang={s.lang} dir={s.dir ?? "auto"}>
                                {s.text}
                            </div>
                        </div>
                        <div
                            className="chat-bubble"
                            style={{
                                background: "var(--accent)",
                                padding: "12px 14px",
                                border: INK_BORDER,
                                fontSize: 14,
                                color: "var(--ink)",
                                lineHeight: 1.45,
                            }}
                        >
                            <BubbleLabel>tl;dr</BubbleLabel>
                            <div style={{ fontWeight: 500 }}>{s.tldr}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div
                style={{
                    paddingTop: 6,
                    borderTop: "1px dashed rgba(0,0,0,0.12)",
                    marginTop: 4,
                }}
            >
                <div
                    style={{
                        fontSize: 11,
                        color: "#65676b",
                        marginBottom: 8,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        fontFamily: "var(--font-mono)",
                    }}
                >
                    try another language
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {Object.keys(TRANSCRIPT_SAMPLES).map((l) => {
                        const active = l === lang;
                        return (
                            <button
                                key={l}
                                type="button"
                                className="chat-lang-chip"
                                aria-pressed={active}
                                onClick={() => setLang(l)}
                                style={{
                                    background: active ? "var(--ink)" : "white",
                                    color: active ? "white" : "var(--ink)",
                                    border: INK_BORDER,
                                    borderRadius: 999,
                                    padding: "8px 13px",
                                    minHeight: 40,
                                    fontSize: 12.5,
                                    fontWeight: 600,
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                }}
                            >
                                {TRANSCRIPT_SAMPLES[l].flag}{" "}
                                <bdi lang={TRANSCRIPT_SAMPLES[l].lang}>{l}</bdi>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function BubbleLabel({ children }: { children: ReactNode }) {
    return (
        <div
            style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--ink)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 4,
            }}
        >
            {children}
        </div>
    );
}
