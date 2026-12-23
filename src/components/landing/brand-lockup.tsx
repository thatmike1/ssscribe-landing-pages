import { SnakeIcon } from "@/components/snake";
import { Wordmark } from "@/components/wordmark";
import type { ProductConfig } from "./types";

export function BrandLockup({
    product,
    color = "var(--ink)",
    iconBg,
}: {
    product: ProductConfig;
    color?: string;
    iconBg?: string;
}) {
    return (
        <div className="lockup">
            <SnakeIcon size="1.6em" variant={product.variant} bg={iconBg} />
            <Wordmark size="1em" name={product.name} color={color} />
        </div>
    );
}
