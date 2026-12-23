import { useId, useLayoutEffect, useRef } from "react";
import { geometry, lighting } from "./geometry";
import { animate, base, type Frame } from "./motion";

const heights = [8, 17, 29, 21, 10, 16, 30, 39, 23, 11, 18, 26, 12, 8];
const heroLight = lighting(37);
const letterLight = lighting(16);

function bind(svg: SVGSVGElement, hero: boolean) {
    // resolve once per mount. React owns the structure, the rig writes only
    // pose attributes, so a moving snake never rerenders the landing page.
    const parts = Object.fromEntries(
        Array.from(svg.querySelectorAll<SVGElement>("[data-part]"), (el) => [el.dataset.part!, el]),
    );
    const layers = hero ? heroLight : letterLight;
    const rings = Array.from(parts.light.children);
    const pupils = svg.querySelectorAll("[data-eye]");
    const glints = svg.querySelectorAll("[data-glint]");
    function show(node: SVGElement, amount: number, x: number, y: number, angle: number) {
        node.setAttribute("opacity", String(amount));
        node.setAttribute(
            "transform",
            `translate(${x} ${y}) rotate(${angle}) scale(${0.7 + 0.3 * amount})`,
        );
    }
    function draw(p: Frame, time: number) {
        const g = geometry(p);
        parts.body.setAttribute("d", g.contour(0));
        rings.forEach((ring, i) => ring.setAttribute("d", g.contour(layers[i].u)));
        parts.belly.setAttribute("d", g.belly);
        parts.head.setAttribute("transform", g.head);
        parts.eyes.setAttribute("transform", g.eyes);
        parts.eyes.setAttribute("opacity", String(g.open));
        pupils.forEach((eye) => eye.setAttribute("transform", g.look));
        glints.forEach((dot) => dot.setAttribute("transform", g.glint));
        parts.lids.setAttribute("d", g.lids);
        parts.lids.setAttribute("opacity", String(g.shut));
        parts.tongue.setAttribute("transform", g.tongue);
        parts.tongue.setAttribute("opacity", String(g.tongueOpacity));

        if (!hero) return;
        show(parts.pop, p.stars, 504 + p.x * 0.45, 91 + p.y * 0.6, 14 * p.stars);
        show(parts.snores, p.snores, 482, 83 + 6 * Math.sin(time * 3.2), -7);
        show(parts.note, p.note, 503, 265 + 14 * (1 - p.note), -5);
        if (p.note < 0.001) return;
        parts.bars.setAttribute("opacity", String(1 - p.done));
        parts.lines.setAttribute("opacity", String(p.done));
        for (let i = 0; i < heights.length; i++) {
            const bar = parts.bars.children[i],
                dist = p.progress * 15 - i;
            bar.setAttribute("stroke", dist > 0 ? "#2563eb" : "#b9d1ff");
            bar.setAttribute("transform", `scale(1 ${1 + 0.28 * Math.max(0, 1 - Math.abs(dist))})`);
        }
    }
    draw(base, 0);
    return animate(svg, hero, draw);
}

function Eye({ far = false }: { far?: boolean }) {
    return (
        <g transform={far ? "translate(75 -1) scale(.76 1)" : "translate(-27 0)"}>
            <g data-eye="">
                <ellipse rx="14" ry="17" fill="#121f37" />
                <circle data-glint="" r="4.6" fill="white" />
            </g>
        </g>
    );
}

function Reactions() {
    const pill = "M-45 -31h90a31 31 0 0 1 0 62h-90a31 31 0 1 1 0 -62";
    return (
        <>
            <g data-part="note">
                <path d={pill} transform="translate(4 5)" />
                <path d={pill} fill="white" stroke="var(--ink)" strokeWidth="3.5" />
                <g data-part="bars" strokeWidth="5">
                    {heights.map((h, i) => (
                        <path key={i} d={`M${8 * i - 52} ${-h / 2}v${h}`} />
                    ))}
                </g>
                <g data-part="lines" stroke="var(--ink)" strokeWidth="5" fill="none">
                    <path d="M-20 -7h69M-20 7h42" />
                    <path stroke="var(--accent-strong)" d="M-53 0l7 7 12-15" />
                </g>
            </g>
            <g data-part="pop" fill="white" stroke="var(--ink)" strokeWidth="3.5">
                <path d="M0 -22Q3 -3 17 0Q3 3 0 22Q-3 3 -17 0Q-3 -3 0 -22Z" />
                <path d="M34 14Q36 24 44 26Q36 28 34 39Q32 28 24 26Q32 24 34 14Z" />
            </g>
            <g data-part="snores" stroke="var(--ink)" strokeWidth="5" fill="none">
                <path d="M0 0h13L0 14h13M22 -21h19L22 0h19M54 -50h25L54 -23h25" />
            </g>
        </>
    );
}

export function Glaze({
    hero,
    pokeRef,
}: {
    hero: boolean;
    pokeRef: React.RefObject<(() => void) | null>;
}) {
    const ref = useRef<SVGSVGElement>(null);
    const id = useId();
    useLayoutEffect(() => {
        const actor = bind(ref.current!, hero);
        pokeRef.current = actor.poke;
        return () => {
            pokeRef.current = null;
            actor.dispose();
        };
    }, [hero, pokeRef]);
    return (
        <svg
            ref={ref}
            aria-hidden="true"
            viewBox="0 0 600 600"
            width="100%"
            height="100%"
            fill="var(--ink)"
            strokeLinejoin="round"
            strokeLinecap="round"
            style={{ display: "block", overflow: "visible", pointerEvents: "none" }}
        >
            <defs>
                <mask
                    id={id}
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="600"
                    height="600"
                    style={{ maskType: "alpha" }}
                >
                    <path data-part="body" fill="white" />
                </mask>
            </defs>
            {/* firefox clips each layer separately. Mask the finished colours once to avoid a dark rim. */}
            <g mask={`url(#${id})`}>
                <rect width="600" height="600" fill="#044bd9" />
                <g data-part="light">
                    {(hero ? heroLight : letterLight).map(({ u, fill }) => (
                        <path key={u} fill={fill} />
                    ))}
                </g>
                <path data-part="belly" fill="#b0deff" opacity=".76" />
            </g>
            <g data-part="head">
                <g transform="translate(6 1) scale(.91 .88)">
                    <g transform="translate(6.6 0) scale(.7)">
                        <g data-part="eyes">
                            <Eye />
                            <Eye far />
                        </g>
                        <path data-part="lids" fill="none" stroke="var(--ink)" strokeWidth="5" />
                    </g>
                    <g transform="translate(10 3) scale(.7)" opacity=".55">
                        <ellipse cx="27" cy="9" rx="2.1" ry="3.5" transform="rotate(-19 27 9)" />
                        <ellipse cx="40" cy="9" rx="2" ry="3.4" transform="rotate(17 40 9)" />
                    </g>
                    <path
                        data-part="tongue"
                        d="M-7 0 C-5 25 8 34 8 52 Q9 58 13 54 Q18 47 17 38 Q25 44 35 44 Q41 44 36 39 C20 27 9 14 6 0Z"
                        fill="#ff6372"
                    />
                    <path
                        d="M6 22 C16 38 46 39 56 22"
                        fill="none"
                        stroke="var(--ink)"
                        strokeWidth="2"
                    />
                </g>
            </g>
            {hero && <Reactions />}
        </svg>
    );
}
