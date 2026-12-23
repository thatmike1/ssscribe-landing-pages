import { useRef } from "react";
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
    reply,
}: {
    size?: number;
    variant?: ProductVariant;
    bg?: string;
    reply?: string;
}) {
    return (
        <span
            aria-hidden
            style={{
                width: size,
                height: size,
                background: bg ?? "var(--ink)",
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                flexShrink: 0,
            }}
        >
            <span
                key={reply}
                className={reply ? "snake-reply" : undefined}
                style={{ width: "92%", height: "92%" }}
            >
                <Still variant={variant} />
            </span>
        </span>
    );
}
