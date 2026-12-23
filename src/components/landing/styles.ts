import type { CSSProperties } from "react";

/**
 * the display face. momo trust display ships a single weight, so the weight is
 * pinned here: asking for 800 would get a browser-synthesised faux bold.
 */
export const displayFace: CSSProperties = {
    fontFamily: "var(--font-display)",
    fontWeight: 400,
};
