// geometry in a 600-unit square. The head ends at the first knot, the tail at the last.
export const neutral = {
    x: 0,
    y: 0,
    bend: 0,
    lift: 0,
    curl: 0,
    angle: 0,
    dx: 0,
    dy: 0,
    sleep: 0,
    blink: 0,
    tongue: 1,
    flick: 0,
};
export type Pose = typeof neutral;
const { sin, cos, PI, hypot, min, max } = Math;
const clamp = (x: number) => min(1, max(0, x));
const smooth = (x: number) => {
    const t = clamp(x);
    return t * t * (3 - 2 * t);
};
const round = (x: number) => Math.round(x * 100) / 100;
const pair = (x: number, y: number) => `${round(x)},${round(y)}`;

// cubic centreline. The third number at each knot is the radius.
const knots = [
    [409, 125, 40],
    [293, 81, 40],
    [199, 170, 52],
    [308, 283, 45],
    [410, 390, 51],
    [311, 483, 44],
    [164, 422, 28],
    [83, 497, 2.1],
];
const handles = [
    [373, 105, 347, 74],
    [239, 83, 199, 121],
    [199, 226, 254, 255],
    [365, 313, 410, 336],
    [410, 445, 367, 483],
    [252, 483, 210, 421],
    [115, 423, 118, 474],
];
const steps = 24;
const join = 1;
function bone(t: number) {
    const i = min(6, Math.floor(t)),
        u = t - i,
        v = 1 - u;
    const a = knots[i],
        b = knots[i + 1],
        h = handles[i];
    const axis = (k: number) =>
        v * v * v * a[k] + 3 * v * v * u * h[k] + 3 * v * u * u * h[k + 2] + u * u * u * b[k];
    // carry the taper smoothly through the penultimate knot into the tip.
    const slope = 0.55;
    const end = 0.3;
    const width =
        i < 5 ? smooth(u) : i === 5 ? u * u * (1 + slope * (1 - u)) : u * (1 - end * (1 - u));
    return { t, x: axis(0), y: axis(1), r: a[2] + (b[2] - a[2]) * width };
}

const bones = Array.from({ length: 7 * steps + 1 }, (_, i) => bone(i / steps));

function spine(p: Pose) {
    const pts = bones.map(({ t, x, y, r }) => {
        const neck = 1 - smooth(t / 3.65),
            turn = sin((PI * t) / 3.5);
        const tail = smooth((t - 5.45) / 1.55);
        return {
            x: x + neck * p.x + turn * p.bend + tail * p.curl * 0.14,
            y: y + neck * p.y + sin((PI * t) / 5.5) * p.lift + tail * p.curl,
            r,
            t,
            nx: 0,
            ny: 0,
            point(d: number, along = 0) {
                return pair(
                    this.x + this.nx * this.r * d + this.ny * along,
                    this.y + this.ny * this.r * d - this.nx * along,
                );
            },
        };
    });
    for (let i = 0; i < pts.length; i++) {
        const a = pts[max(0, i - 1)],
            b = pts[min(i + 1, pts.length - 1)];
        const dx = b.x - a.x,
            dy = b.y - a.y,
            len = hypot(dx, dy);
        const q = pts[i];
        q.nx = -dy / len;
        q.ny = dx / len;
    }
    return pts;
}

// nested contours approximate a round cross section lit from the top left.
// the small letter needs fewer layers than the large hero.
export function lighting(count: number) {
    return Array.from({ length: count }, (_, i) => {
        const u = 1 - cos(((i + 1) * PI) / (2 * (count + 1)));
        const f = Math.sqrt(1 - (1 - u) ** 2);
        const rgb = [4 + 49 * f ** 9, 75 + 65 * f + 38 * f ** 7, 217 + 38 * f];
        return { u, fill: `rgb(${rgb.map(Math.round).join(",")})` };
    });
}

const cubic = (a: string, b: string, c: string) => `C${a} ${b} ${c}`;
export function geometry(p: Pose) {
    const pts = spine(p),
        head = pts[0],
        seam = pts[steps],
        tip = pts[pts.length - 1];
    const theta = (p.angle * PI) / 180,
        c = cos(theta),
        s = sin(theta);
    const turnPoint = (x: number, y: number, u = 0) =>
        pair(
            head.x + (c * x - s * y) * (1 - u) - 14 * u,
            head.y + (s * x + c * y) * (1 - u) - 26 * u,
        );
    // each lighting contour continues around the turning head. Pull the
    // smaller contours up and left, toward the light on the crown.
    function closeHead(u: number) {
        const axis = (-0.41 * seam.nx - 0.5 * seam.ny) * u;
        const turn = (x: number, y: number) => turnPoint(x, y, u);
        return (
            cubic(seam.point(axis - 1 + u, -40), turn(-61, -6), turn(-53, 12)) +
            cubic(turn(-43, 35), turn(-15, 52), turn(27, 52)) +
            cubic(turn(63, 52), turn(82, 34), turn(75, 6)) +
            cubic(turn(68, -25), turn(42, -51), turn(5, -54)) +
            cubic(turn(-31, -57), seam.point(axis + 1 - u, -56), seam.point(axis + 1 - u))
        );
    }

    // build the outline and inner highlights along the same surface normals.
    function contour(u: number) {
        let top = "",
            bottom = "";
        const stride = u === 0 ? 1 : 3;
        for (let i = steps; i < pts.length; i += stride) {
            const q = pts[i];
            const axis = (-0.41 * q.nx - 0.5 * q.ny) * u;
            top += q.point(axis + 1 - u) + " ";
            bottom = q.point(axis - 1 + u) + " " + bottom;
        }
        const end = tip.point(0, u === 0 ? 4 : (1 - u) * 7);
        return `M${top}Q${end} ${bottom}${closeHead(u)}Z`;
    }
    const path = (a: number, b: number, offset: (t: number) => number) => {
        const start = Math.round(a * steps),
            end = Math.round(b * steps),
            dir = Math.sign(end - start);
        let d = "";
        for (let i = start; i !== end + dir; i += dir) {
            const q = pts[i];
            d += q.point(offset(q.t)) + " ";
        }
        return d;
    };

    // extend the belly past the silhouette. Coincident edges let a thin
    // stripe of the dark base show through as the subpixel coverage changes.
    const bleed = 0.12;
    const belly =
        "M" +
        path(join, 3.35, () => -1 - bleed) +
        "L" +
        path(3.35, join, (t) => 0.56 * smooth((3.35 - t) / 1.18) - 1) +
        cubic(seam.point(-0.44, -37), turnPoint(-62, -18), turnPoint(-54, 14)) +
        cubic(turnPoint(-66, -1), seam.point(-1 - bleed, -40), seam.point(-1 - bleed)) +
        "Z" +
        "M" +
        path(2.42, 5.86, () => 1 + bleed) +
        "L" +
        path(5.86, 2.42, (t) => 1 - 0.5 * smooth((t - 2.42) / 1.38) * smooth((5.86 - t) / 1.24)) +
        "Z";

    // counter-rotate the gaze so the highlights still aim at the pointer
    // when the neck tilts. The unit disc keeps the whites inside both eyes.
    const distance = hypot(p.dx, p.dy),
        rest = 1 - clamp(distance);
    const x = (c * p.dx + s * p.dy) / max(1, distance),
        y = (c * p.dy - s * p.dx) / max(1, distance);
    const lid = round(-9 + 24 * p.sleep);
    const tongue = clamp(p.tongue);
    return {
        contour,
        belly,
        head: `translate(${pair(head.x, head.y)}) rotate(${round(p.angle)})`,
        eyes: `translate(0 1) scale(1 ${round(max(0.01, 1 - p.blink))}) translate(0 -1)`,
        open: clamp(7 * (1 - p.blink)),
        look: `translate(${pair(1.7 * x, 1.8 * y)})`,
        glint: `translate(${pair(4.3 * rest + 8 * x, -6.6 * rest + 10 * y - 0.8 * (1 - rest))})`,
        lids: `M-40 5 Q-27 ${lid} -14 5 M65 4 Q75 ${lid} 85 4`,
        shut: clamp((p.blink - 0.65) * 3),
        tongue: `translate(35 33) rotate(${round(p.flick)}) scale(${pair(0.8 * Math.sqrt(tongue), 0.86 * tongue)})`,
        tongueOpacity: smooth((p.tongue - 0.11) * 4),
    };
}
