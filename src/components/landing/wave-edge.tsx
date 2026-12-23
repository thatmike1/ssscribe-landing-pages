import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";

/** enough bars to cross the viewport at the widest bar and gap in index.css. */
const BARS = 44;

/** speech, not noise: loud and quiet syllables under a slower phrase. */
function loudness(i: number, seed: number) {
    const syllable = Math.abs(Math.sin(i * 1.27 + seed) * Math.cos(i * 0.61 + seed * 2.3));
    const phrase = 0.6 + 0.4 * Math.sin(i * 0.29 + seed * 1.7);
    return 0.12 + 0.88 * Math.pow(syllable, 0.7) * phrase;
}

/**
 * where two sections meet: a voice note drawn in the lower section's colour,
 * standing on its top edge. the page gets quieter as it goes (see `level`), so
 * the sound settles into something you can read.
 *
 * it answers to scrolling, to the pointer, and to a snake poke or a language
 * pick. the loop only runs while the edge is on screen, writes transforms only,
 * and never starts under reduced motion.
 */
export function WaveEdge({
    level = 1,
    seed = 1,
    swell = false,
}: {
    level?: number;
    seed?: number;
    /** quiet on the left, loud on the right: the hero's sound comes from its snake. */
    swell?: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);

    // layout effect: the swell depends on the width, and must be there at first paint.
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const bars = Array.from(el.children) as HTMLElement[];
        const volume = (i: number) => {
            if (!swell) return 1;
            const x = Math.min(1, Math.max(0, (bars[i].offsetLeft / el.offsetWidth - 0.4) / 0.25));
            return 0.38 + 0.62 * x * x * (3 - 2 * x);
        };
        let gain = bars.map((_, i) => volume(i));
        const rest = bars.map((_, i) => loudness(i, seed));
        const rested = () => rest.map((h, i) => h * gain[i]);
        const now = rested();
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        const pointer = { x: -9999, y: -9999 };
        let frame = 0;
        let last = 0;
        let energy = 0;
        let scrollY = window.scrollY;
        let visible = false;

        const paint = () =>
            bars.forEach((bar, i) => {
                bar.style.transform = `translateY(${((1 - now[i]) * 100).toFixed(2)}%)`;
            });

        const tick = (time: number) => {
            frame = requestAnimationFrame(tick);
            const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
            last = time;
            const t = time / 1000;
            energy *= Math.exp(-dt * 1.9);
            const box = el.getBoundingClientRect();
            const near = Math.max(0, 1 - Math.abs(pointer.y - (box.top + box.height / 2)) / 260);
            const half = bars[0].offsetWidth / 2;
            const follow = 1 - Math.exp(-dt * 13);
            for (let i = 0; i < bars.length; i++) {
                const talk = 0.5 + 0.5 * Math.sin(t * 11 + i * 1.9) * Math.sin(t * 7.3 + i * 0.8);
                const x = bars[i].offsetLeft + half;
                const lean = near * Math.exp(-(((pointer.x - x) / 110) ** 2));
                const goal =
                    gain[i] *
                    (rest[i] * (0.9 + 0.1 * Math.sin(t * 1.7 + i * 0.6)) +
                        energy * (talk - 0.35) * 0.7 +
                        lean * 0.45);
                now[i] += (Math.max(0.08, Math.min(1, goal)) - now[i]) * follow;
            }
            paint();
        };

        const sync = () => {
            cancelAnimationFrame(frame);
            frame = last = 0;
            if (visible && !reduced.matches && !document.hidden)
                frame = requestAnimationFrame(tick);
            else if (reduced.matches) {
                rested().forEach((h, i) => (now[i] = h));
                paint();
            }
        };
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        });
        const onResize = () => {
            gain = bars.map((_, i) => volume(i));
            if (reduced.matches) sync();
        };
        const onScroll = () => {
            energy = Math.min(1, energy + Math.abs(window.scrollY - scrollY) / 900);
            scrollY = window.scrollY;
        };
        const onMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            pointer.x = e.clientX;
            pointer.y = e.clientY;
        };
        const onClick = (e: MouseEvent) => {
            if ((e.target as Element).closest?.(".snake-poke, .chat-lang-chip")) energy = 1;
        };

        paint();
        io.observe(el);
        window.addEventListener("resize", onResize);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("click", onClick);
        document.addEventListener("visibilitychange", sync);
        reduced.addEventListener("change", sync);
        return () => {
            cancelAnimationFrame(frame);
            io.disconnect();
            window.removeEventListener("resize", onResize);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("click", onClick);
            document.removeEventListener("visibilitychange", sync);
            reduced.removeEventListener("change", sync);
        };
    }, [seed, swell]);

    return (
        <div
            ref={ref}
            aria-hidden
            className="wave-edge"
            style={{ "--level": level } as CSSProperties}
        >
            {Array.from({ length: BARS }, (_, i) => (
                <span
                    key={i}
                    style={{
                        transform: `translateY(${((1 - loudness(i, seed)) * 100).toFixed(2)}%)`,
                    }}
                />
            ))}
        </div>
    );
}
