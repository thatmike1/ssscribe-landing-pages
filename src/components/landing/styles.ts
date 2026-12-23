import type { CSSProperties } from "react";

export const INK_BORDER = "1.5px solid var(--ink)";

export const labelStyle: CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
};

/**
 * the display face. momo trust display ships a single weight, so the weight is
 * pinned here: asking for 800 would get a browser-synthesised faux bold.
 */
export const displayFace: CSSProperties = {
    fontFamily: "var(--font-display)",
    fontWeight: 400,
};

export const titleTracking: CSSProperties = {
    ...displayFace,
    letterSpacing: "-0.035em",
    lineHeight: 0.95,
};

/**
 * shared by BrandButton and BrandLink so a cta reads identically whether it
 * navigates or fires a handler. inline-flex (not the button default) keeps the
 * two elements on the same metrics; nowrap stops the arrow orphaning onto a
 * second line and inflating the sticky nav on phones.
 */
export const visuallyConsistentButton: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: INK_BORDER,
    borderRadius: 999,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    textDecoration: "none",
    whiteSpace: "nowrap",
};
