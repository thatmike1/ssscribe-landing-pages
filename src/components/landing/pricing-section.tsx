import { SECTION_IDS } from "@/lib/site";
import { Eyebrow, Section, SectionHeading } from "./primitives";
import { Reveal } from "./reveal";
import { displayFace } from "./styles";

const FREE_LINES = [
    ["  20 min audio / mo", "incl."],
    ["  47 languages", "incl."],
    ["  tl;dr summaries", "incl."],
] as const;

const PAID_LINES = [
    ["  600 min audio / mo", "incl."],
    ["  no daily message limit", "incl."],
    ["  warm fuzzies", "incl."],
] as const;

/** a till's saw-tooth: down, up, down across the full width, ending as it starts. */
const TEETH = 24;
const TORN_EDGE_CLIP = `polygon(0 0, 100% 0, ${Array.from(
    { length: TEETH + 1 },
    (_, i) =>
        `${(100 - (i * 100) / TEETH).toFixed(3)}% ${i % 2 === 0 ? "calc(100% - 11px)" : "100%"}`,
).join(", ")})`;

function ReceiptRow({
    label,
    value,
    big = false,
    dim = false,
}: {
    label: string;
    value: string;
    big?: boolean;
    dim?: boolean;
}) {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                padding: "10px 0",
                borderBottom: "1px dashed rgba(10,24,64,0.18)",
                color: dim ? "var(--muted)" : "var(--ink)",
                fontSize: big ? 17 : 14,
                fontWeight: big ? 700 : 500,
            }}
        >
            <span>{label}</span>
            <span>{value}</span>
        </div>
    );
}

function Receipt() {
    return (
        // a css border can't follow a clip-path, so the outline is an ink sheet
        // with the paper laid 2px inside it, both torn by the same polygon.
        <div style={{ background: "var(--ink)", padding: 2, clipPath: TORN_EDGE_CLIP }}>
            <div
                style={{
                    background: "#fffdf7",
                    padding: "28px clamp(20px, 6vw, 32px) 38px",
                    fontFamily: "var(--font-mono)",
                    clipPath: TORN_EDGE_CLIP,
                }}
            >
                <div
                    style={{
                        textAlign: "center",
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        marginBottom: 4,
                    }}
                >
                    messscribe
                </div>
                <div
                    style={{
                        textAlign: "center",
                        fontSize: 11,
                        color: "var(--muted)",
                        marginBottom: 16,
                    }}
                >
                    order #2026-04 · thanks for forwarding
                </div>

                <div style={{ borderTop: "1px dashed var(--ink)", paddingTop: 14 }}>
                    <ReceiptRow label="free" value="€0.00" />
                    {FREE_LINES.map(([l, r]) => (
                        <ReceiptRow key={l} label={l} value={r} dim />
                    ))}
                </div>

                <div
                    style={{
                        marginTop: 18,
                        paddingTop: 14,
                        borderTop: "1px dashed var(--ink)",
                    }}
                >
                    <ReceiptRow label="pro" value="€4.00 / mo" big />
                    {PAID_LINES.map(([l, r]) => (
                        <ReceiptRow key={l} label={l} value={r} dim />
                    ))}
                </div>

                <div
                    style={{
                        marginTop: 18,
                        padding: "12px 0",
                        borderTop: "2px solid var(--ink)",
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 18,
                        fontWeight: 700,
                    }}
                >
                    <span>your move</span>
                    <span style={{ color: "var(--accent)" }}>€0 — €4</span>
                </div>

                <div
                    style={{
                        textAlign: "center",
                        textWrap: "balance",
                        marginTop: 16,
                        fontSize: 11,
                        color: "var(--muted)",
                    }}
                >
                    * cancel any time, keep the month · ssstill cooking
                </div>
            </div>
        </div>
    );
}

function Commentary() {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: 32,
            }}
        >
            <div>
                <h3
                    style={{
                        ...displayFace,
                        fontSize: "clamp(26px, 3vw, 36px)",
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                        margin: "0 0 12px",
                    }}
                >
                    free is a real plan.
                </h3>
                <div
                    style={{
                        fontSize: 17,
                        color: "var(--muted)",
                        lineHeight: 1.5,
                        fontWeight: 500,
                    }}
                >
                    not a 7-day teaser. not a feature ladder. 20 minutes a month covers the average
                    human's voice-note diet for free, forever.
                </div>
            </div>
            <div>
                <h3
                    style={{
                        ...displayFace,
                        fontSize: "clamp(26px, 3vw, 36px)",
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                        margin: "0 0 12px",
                    }}
                >
                    <span style={{ color: "var(--accent)" }}>€4</span> is the indie price.
                </h3>
                <div
                    style={{
                        fontSize: 17,
                        color: "var(--muted)",
                        lineHeight: 1.5,
                        fontWeight: 500,
                    }}
                >
                    built by one person, priced like a sandwich. 600 minutes a month, which is ten
                    hours of other people talking. send /pro in the chat to get it.
                </div>
            </div>
        </div>
    );
}

export function PricingSection() {
    return (
        <Section
            id={SECTION_IDS.pricing}
            label="pricing"
            style={{ padding: "var(--pad-y-md) var(--pad-x)", textAlign: "center" }}
        >
            <Reveal>
                <Eyebrow>pricing · short receipt</Eyebrow>
                <SectionHeading style={{ margin: "0 0 28px" }}>
                    two prices. one of them is zero.
                </SectionHeading>
                <div className="pricing-receipt-grid" style={{ textAlign: "left" }}>
                    {/* drop-shadow (not box-shadow) so the hard offset follows
                        the torn clip edge instead of being clipped away.
                        slight tilt = stamped onto the page, not aligned to it.
                        it feeds out of the till once, when it scrolls in. */}
                    <div className="receipt-stamp">
                        <div className="receipt-print">
                            <Receipt />
                        </div>
                    </div>
                    <Commentary />
                </div>
            </Reveal>
        </Section>
    );
}
