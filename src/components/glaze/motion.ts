import { neutral } from "./geometry";

const { sin, cos, min, max, exp } = Math;
const unit = (x: number) => max(0, min(1, x));
const ease = (t: number) => unit(t) ** 2 * (3 - 2 * unit(t));
const pulse = (t: number, a: number, b: number, d: number) => ease((t - a) / d) * ease((b - t) / d);

const lengths = { glance: 2, listen: 4.55, poke: 1.26, nap: 5.1 };
type Move = keyof typeof lengths | "idle";
export const base = { ...neutral, note: 0, progress: 0, done: 0, stars: 0, snores: 0 };
export type Frame = typeof base;
type Pointer = { x: number; y: number; stamp: number };

function target(name: Move, t: number, time: number, pointer: Pointer, hero: boolean) {
    const p = { ...base };
    const attention = ease((pointer.stamp + 3 - time) / 1.1);
    if (name === "idle") {
        const scan = pulse(time % 8.3, 4.7, 5.68, 0.22);

        p.dx = pointer.x * attention;
        p.dy = pointer.y * attention;
        p.x = 6 * sin(time * 1.52) + 43 * p.dx;
        p.y = 4 * sin(time * 2.15) + 23 * p.dy;
        p.angle = 3 * sin(time * 1.54) + 10 * p.dy + 4 * p.dx;
        p.bend = -5 * sin(time * 1.55 - 0.9) - 8 * p.dx;
        p.lift = 3 * sin(time * 2.15 - 0.7);
        p.curl = 9 * sin(time * 1.65 - 1.6) + 4 * sin(time * 3.1);
        p.blink = max(pulse(time % 6.8, 2.1, 2.32, 0.08), pulse(time % 6.8, 5.2, 5.4, 0.08));
        p.tongue = 1 - scan * (0.65 + 0.35 * cos(time * 22));
        p.flick = 6 * sin(time * 2) + scan * 19 * sin(time * 23);
    } else if (name === "glance") {
        // the letter looks down at the messenger link as the last heading arrives.
        const peek = pulse(t, 0.18, 1.9, 0.45);
        p.dy = peek;
        p.dx = -0.3 * peek;
        p.y = 22 * peek;
        p.angle = 12 * peek;
        p.curl = -14 * peek;
    } else if (name === "listen") {
        const lean = pulse(t, 0.12, 3.52, 0.46);
        const beat = sin(t * 12) + 0.52 * sin(t * 19);
        const nod = pulse(t, 3.17, 3.74, 0.26);
        p.note = pulse(t, 0, 4.48, 0.22);
        p.progress = unit((t - 0.35) / 2.63);
        p.done = ease((t - 3.01) / 0.23);
        p.x = lean * (32 + beat * 3) - nod * 14 + 12 * attention * pointer.x;
        p.y = lean * (16 + beat * 4) + nod * 21;
        p.angle = lean * (13 + 2 * beat) + nod * 8 + 5 * attention * pointer.y;
        // follow the playhead across the note, glancing back at a moving pointer.
        const watch = pulse(t, 0.12, 3.8, 0.32);
        p.dx = watch * (-0.34 + 1.12 * p.progress) * (1 - attention) + pointer.x * attention;
        p.dy = watch * (1 - attention) + pointer.y * attention;
        p.bend = -12 * lean;
        p.lift = 6 * lean * cos(t * 5);
        p.curl = lean * (-13 + 17 * sin(t * 6 - 0.7));
        p.tongue = 1 - pulse(t, 0, 3.95, 0.18);
        p.blink = pulse(t, 3.11, 3.86, 0.13);
    } else if (name === "poke") {
        const dip = 1 - ease((t - 0.095) / 0.11),
            spring = pulse(t, 0.1, 0.57, 0.17);
        const wobble = sin(t * 17) * exp(-t * 3);
        p.x = -32 * dip + 28 * spring - 22 * wobble;
        p.y = 36 * dip - 22 * spring;
        p.angle = 12 * dip - 10 * spring - 6 * wobble;
        p.bend = 16 * cos(12 * t) * exp(-2.2 * t);
        p.lift = 10 * sin(10 * t) * exp(-2 * t);
        p.curl = -39 * pulse(t, 0.14, 0.62, 0.22) + 18 * pulse(t, 0.54, 1, 0.21);
        p.blink = 1 - ease((t - 0.19) / 0.11);
        p.tongue = ease((t - 0.25) / 0.15);
        p.flick = 27 * sin(21 * t) * spring;
        p.stars = 1 - ease((t - 0.28) / 0.3);
    } else if (name === "nap") {
        const droop = pulse(t, 0.02, 4.54, 0.72);
        const breath = cos(3.2 * t);
        p.sleep = droop;
        p.x = -23 * droop;
        p.y = droop * (46 + breath * 5) - 18 * pulse(t, 4.09, 4.8, 0.29);
        p.angle = 14 * droop - 6 * pulse(t, 4.1, 4.82, 0.29);
        p.bend = -14 * droop;
        p.lift = droop * (9 + 3 * breath);
        p.curl = -32 * droop;
        p.blink = pulse(t, 0.17, 4.18, 0.34);
        p.tongue = 1 - pulse(t, 0.04, 4.44, 0.34);
        p.snores = pulse(t, 0.66, 4.18, 0.33);
    }
    if (!hero) {
        // preserve the letter spacing and keep the heading quiet.
        p.x *= 0.42;
        p.y *= 0.65;
        p.bend *= 0.5;
        p.curl *= 0.6;
        p.angle *= 0.7;
    }
    return p;
}

// each channel retains its velocity through interruptions. The eyes lead,
// the neck takes the weight, and the tail catches up last.
const rates: Partial<Frame> = {
    x: 17,
    y: 19,
    angle: 21,
    bend: 12,
    lift: 12,
    curl: 11,
    blink: 68,
    dx: 38,
    dy: 38,
    tongue: 36,
    flick: 40,
    stars: 40,
};

const channels = Object.keys(base) as (keyof Frame)[];

// a clock per snake counts visible time only. Keep the physics outside React.
export function animate(
    stage: SVGSVGElement,
    hero: boolean,
    draw: (p: Frame, clock: number) => void,
) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pose = { ...base },
        speed = { ...base };
    for (const k of channels) speed[k] = 0;
    let clock = 0,
        last = 0,
        frame = 0,
        lastInput = 0,
        start = 0;
    let move: Move = "idle",
        ratio = 0,
        intro = true,
        kick = 1;
    const pointer = { x: 0, y: 0, stamp: -10 };
    function select(next: Move) {
        move = next;
        start = lastInput = clock;
    }
    function step(dt: number) {
        clock += dt;
        if (move !== "idle" && clock - start > lengths[move]) select("idle");
        if (intro && ratio >= arrival && clock > (hero ? 1.35 : 0.25)) {
            intro = false;
            select(hero ? "listen" : "glance");
        }
        if (hero && !intro && move === "idle" && clock - lastInput > 18) select("nap");
        const goal = target(move, clock - start, clock, pointer, hero);
        for (const key of channels) {
            const w = rates[key] ?? 24;
            speed[key] += dt * (w * w * (goal[key] - pose[key]) - 1.64 * w * speed[key]);
            pose[key] += speed[key] * dt;
        }
    }
    function tick(now: number) {
        frame = requestAnimationFrame(tick);
        // quiet idle bends need fewer redraws than following the cursor.
        const interval = move === "idle" && clock - lastInput > 3.5 ? 1000 / 30 : 1000 / 60;
        if (last && now - last < interval - 1) return;
        let delta = last ? min(0.06, (now - last) / 1000) : 0;
        last = now;
        while (delta > 0) {
            const dt = min(delta, 1 / 144);
            step(dt);
            delta -= dt;
        }
        draw(pose, clock);
    }
    function follow(event: PointerEvent) {
        if (!frame || event.pointerType === "touch") return;
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.71;
        const y = (event.clientY - rect.top) / rect.height - 0.21;
        const distance = max(0.25, Math.hypot(x, y));
        pointer.x = x / distance;
        pointer.y = y / distance;
        pointer.stamp = lastInput = clock;
        if (move === "nap" || move === "glance") select("idle");
    }
    function poke() {
        if (reduced.matches) {
            stage.animate([{ opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }], { duration: 280 });
            return;
        }
        if (move === "poke") {
            kick *= -1;
            speed.curl = kick * 530;
            speed.angle = kick * 194;
        }
        intro = false;
        select("poke");
    }
    function sync() {
        cancelAnimationFrame(frame);
        frame = last = 0;
        if (reduced.matches) {
            select("idle");
            Object.assign(pose, base);
            pointer.stamp = -10;
            for (const k of channels) speed[k] = 0;
            draw(pose, clock);
        } else if (ratio >= 0.1 && !document.hidden) frame = requestAnimationFrame(tick);
    }
    // wait for the waveform to fit on screen. Pause when only a sliver of
    // the sticker is left under the sticky navigation.
    const arrival = hero ? 0.55 : 0.35;
    const observer = new IntersectionObserver(
        ([entry]) => {
            ratio = entry.intersectionRatio;
            sync();
        },
        { threshold: [0.1, arrival] },
    );
    observer.observe(stage);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", follow, { passive: true });
    return {
        poke,
        dispose() {
            cancelAnimationFrame(frame);
            observer.disconnect();
            reduced.removeEventListener("change", sync);
            document.removeEventListener("visibilitychange", sync);
            window.removeEventListener("pointermove", follow);
        },
    };
}
