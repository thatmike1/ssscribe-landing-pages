import { Fragment } from "react";

const TOKENS = [
    "47 languagesss",
    "no app. no signup.",
    "forward → transcript",
    "tl;dr included",
    "~3 sssecondsss",
    "made by one indie human",
] as const;

/**
 * how many times the token list repeats inside one half of the track. one list
 * is ~1250px, and the loop only looks endless while a half is wider than the
 * viewport: with a single list, anything past that ran out of ticker and showed
 * bare ink on the right. four covers a 5k-wide window.
 */
const REPEATS = 4;

/**
 * full-bleed ticker strip. two identical halves scroll -50% for a seamless
 * loop (css owns the animation, see .marquee in index.css). screen readers get
 * the list once.
 */
export function Marquee() {
    return (
        <div className="marquee">
            <div className="marquee-track">
                {Array.from({ length: REPEATS * 2 }, (_, copy) => (
                    <div key={copy} className="marquee-chunk" aria-hidden={copy > 0 || undefined}>
                        {TOKENS.map((token) => (
                            <Fragment key={token}>
                                <span>{token}</span>
                                <span className="marquee-star">✦</span>
                            </Fragment>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
