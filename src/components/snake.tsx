import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { ProductVariant } from "./landing/types";
import { Glaze } from "./glaze/art";

type SnakeProps = {
    size?: number | string;
    variant?: ProductVariant;
    motion?: "rich" | "calm" | "static";
    poke?: boolean;
    pokeLabel?: string;
    className?: string;
};

function Still({ variant }: { variant: ProductVariant }) {
    return (
        <img
            alt=""
            draggable={false}
            src={variant === "blue" ? "/snake-blue.svg" : "/snake-green.png"}
            style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }}
        />
    );
}

export function Snake({
    size = 200,
    variant = "blue",
    motion = "static",
    poke = false,
    pokeLabel = "poke the snake",
    className,
}: SnakeProps) {
    const pokeRef = useRef<(() => void) | null>(null);
    const art =
        variant === "blue" && motion !== "static" ? (
            <Glaze hero={motion === "rich"} pokeRef={pokeRef} />
        ) : (
            <Still variant={variant} />
        );
    const style = { width: size, height: size, display: "block", flexShrink: 0 };
    if (!poke)
        return (
            <span className={className} style={style}>
                {art}
            </span>
        );
    return (
        <button
            type="button"
            aria-label={pokeLabel}
            className={["snake-poke", className].filter(Boolean).join(" ")}
            style={{
                ...style,
                background: "none",
                border: 0,
                padding: 0,
                font: "inherit",
                color: "inherit",
            }}
            onClick={(event) => {
                if (pokeRef.current) return pokeRef.current();
                const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
                event.currentTarget.animate(
                    reduced
                        ? { opacity: [1, 0.5, 1] }
                        : {
                              transform: [
                                  "rotate(0)",
                                  "rotate(-5deg)",
                                  "rotate(4deg)",
                                  "rotate(0)",
                              ],
                          },
                    { duration: 360 },
                );
            }}
        >
            {art}
        </button>
    );
}

export function SnakeIdle({ size = 540, variant = "blue" }: SnakeProps) {
    return <Snake size={size} variant={variant} motion="rich" poke />;
}

export function SnakeIcon({
    size = 36,
    variant = "blue",
    bg,
}: {
    size?: number | string;
    variant?: ProductVariant;
    bg?: string;
}) {
    return (
        <span aria-hidden style={disc(size, bg)}>
            <span style={{ width: "92%", height: "92%" }}>
                <Still variant={variant} />
            </span>
        </span>
    );
}

/**
 * the chat avatar. it hops whenever `reply` changes. the disc bounces with the
 * snake inside it, so the reaction reads at this size and nothing is cropped.
 */
export function SnakeAvatar({
    size = 52,
    variant = "blue",
    reply,
}: {
    size?: number | string;
    variant?: ProductVariant;
    reply: string;
}) {
    const discRef = useRef<HTMLSpanElement>(null);
    const pokeRef = useRef<(() => void) | null>(null);
    const shown = useRef(reply);
    useEffect(() => {
        if (shown.current === reply) return;
        shown.current = reply;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        pokeRef.current?.();
        const bounce = discRef.current?.animate(
            {
                transform: [
                    "none",
                    "scale(1.06, 0.88)",
                    "translateY(-5px) scale(1.12) rotate(-7deg)",
                    "scale(1.08, 0.95) rotate(4deg)",
                    "none",
                ],
                offset: [0, 0.18, 0.48, 0.76, 1],
                easing: "ease-in-out",
            },
            { duration: 760 },
        );
        return () => bounce?.cancel();
    }, [reply]);
    return (
        <span ref={discRef} aria-hidden style={disc(size)}>
            {/* the drawing sits up and left in its square, so nudge it to the middle. */}
            <span className="snake-avatar">
                {variant === "blue" ? (
                    <Glaze hero={false} pokeRef={pokeRef} />
                ) : (
                    <Still variant={variant} />
                )}
            </span>
        </span>
    );
}

function disc(size: number | string, bg = "var(--ink)"): CSSProperties {
    return {
        width: size,
        height: size,
        background: bg,
        borderRadius: "50%",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        flexShrink: 0,
    };
}
