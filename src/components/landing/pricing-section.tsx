import { SECTION_IDS } from "@/lib/site";
import { Eyebrow, Section, SectionHeading } from "./primitives";
import { Reveal } from "./reveal";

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
    tone = "line",
}: {
    label: string;
    value: string;
    tone?: "plan" | "line";
}) {
    return (
        <div className={`receipt-row receipt-${tone}`}>
            <span>{label}</span>
            <span>{value}</span>
        </div>
    );
}

function Receipt() {
    return (
        <div className="receipt" style={{ clipPath: TORN_EDGE_CLIP }}>
            <div className="receipt-name">messscribe</div>
            <div className="receipt-small">order #2026-04 · thanks for forwarding</div>

            <div className="receipt-block">
                <ReceiptRow label="free" value="€0.00" tone="plan" />
                {FREE_LINES.map(([l, r]) => (
                    <ReceiptRow key={l} label={l} value={r} />
                ))}
            </div>

            <div className="receipt-block">
                <ReceiptRow label="pro" value="€4.00 / mo" tone="plan" />
                {PAID_LINES.map(([l, r]) => (
                    <ReceiptRow key={l} label={l} value={r} />
                ))}
            </div>

            <div className="receipt-total">
                <span>your move</span>
                <span>€0 — €4</span>
            </div>

            <div className="receipt-small">* cancel any time, keep the month · ssstill cooking</div>
        </div>
    );
}

export function PricingSection() {
    return (
        <Section
            id={SECTION_IDS.pricing}
            label="pricing"
            ground="belly"
            wave={{ level: 0.4, seed: 7.7 }}
        >
            <div className="pricing-grid">
                <div>
                    <Eyebrow>pricing · short receipt</Eyebrow>
                    <SectionHeading>two prices. one of them is zero.</SectionHeading>
                    <div className="pricing-notes">
                        <div>
                            <h3>free is a real plan.</h3>
                            <p>
                                not a 7-day teaser. not a feature ladder. 20 minutes a month covers
                                the average human's voice-note diet for free, forever.
                            </p>
                        </div>
                        <div>
                            <h3>
                                <span className="lit">€4</span> is the indie price.
                            </h3>
                            <p>
                                built by one person, priced like a sandwich. 600 minutes a month,
                                which is ten hours of other people talking. send /pro in the chat to
                                get it.
                            </p>
                        </div>
                    </div>
                </div>
                {/* the paper feeds out of the slot, line by line, when it scrolls in. */}
                <Reveal className="till">
                    <div className="till-slot" />
                    <div className="till-mouth">
                        <div className="till-paper">
                            <Receipt />
                        </div>
                    </div>
                </Reveal>
            </div>
        </Section>
    );
}
