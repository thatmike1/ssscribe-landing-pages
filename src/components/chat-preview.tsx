import { useState } from "react";
import { TRANSCRIPT_SAMPLES } from "@/lib/transcripts";
import { SnakeAvatar } from "./snake";
import { VoiceWaveform } from "./voice-waveform";

/**
 * the live preview card. clicking a language pill replays the conversation in
 * that language: the waveform redraws, then the transcript and the tl;dr land
 * one after the other. every sample is laid out at once in the same grid cell
 * (see .chat-stack), so the card is always as tall as its longest one and
 * picking a language never moves the page. messenger theme uses the blue
 * user bubble; whatsscribe (later) flips to green, both in index.css.
 */
export function ChatPreview({ app = "messenger" }: { app?: "messenger" | "whatsapp" }) {
    const [lang, setLang] = useState<string>("Português");
    const sample = TRANSCRIPT_SAMPLES[lang];

    const isWA = app === "whatsapp";

    return (
        <div className="chat" data-app={app}>
            <div className="chat-top">
                <SnakeAvatar variant={isWA ? "green" : "blue"} reply={lang} size={60} />
                <div>
                    <div className="chat-name">{isWA ? "whatsscribe" : "messscribe"}</div>
                    <div className="chat-meta">{isWA ? "online" : "Active now"}</div>
                </div>
                <div className="chat-meta chat-more">●●●</div>
            </div>

            <div className="chat-sent">
                <div className="chat-meta">
                    Forwarded · voice · {sample.duration} · {sample.flag}
                </div>
                <div className="chat-voice">
                    <span className="play-dot">▶</span>
                    {/* keyed so a new pick remounts it and the bars redraw. */}
                    <VoiceWaveform key={lang} width={120} height={20} className="wave-draw" />
                    <span>{sample.duration}</span>
                </div>
            </div>

            {/* announced as one unit when a chip is picked; the idle samples are
                visibility:hidden, so they hold the height and say nothing. */}
            <div className="chat-stack" aria-live="polite">
                {Object.entries(TRANSCRIPT_SAMPLES).map(([name, s]) => (
                    <div key={name} className="chat-reply" data-active={name === lang || undefined}>
                        <div className="chat-bubble">
                            <div className="bubble-label">
                                {s.flag} <bdi lang={s.lang}>{name}</bdi>
                            </div>
                            <div lang={s.lang} dir={s.dir ?? "auto"}>
                                {s.text}
                            </div>
                        </div>
                        <div className="chat-bubble chat-tldr">
                            <div className="bubble-label">tl;dr</div>
                            <div>{s.tldr}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="chat-pick">
                <div className="chat-meta">try another language</div>
                <div className="chat-chips">
                    {Object.keys(TRANSCRIPT_SAMPLES).map((l) => (
                        <button
                            key={l}
                            type="button"
                            className="chat-lang-chip"
                            aria-pressed={l === lang}
                            onClick={() => setLang(l)}
                        >
                            {TRANSCRIPT_SAMPLES[l].flag}{" "}
                            <bdi lang={TRANSCRIPT_SAMPLES[l].lang}>{l}</bdi>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
