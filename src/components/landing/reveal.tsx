import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * marks a block `.is-visible` once, when it scrolls in. it has no motion of its
 * own: each section decides in css what arriving means for it (languages get
 * transcribed, the receipt prints, the steps pop up in order).
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("is-visible");
                    io.disconnect();
                }
            },
            { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div ref={ref} className={["reveal", className].filter(Boolean).join(" ")}>
            {children}
        </div>
    );
}
