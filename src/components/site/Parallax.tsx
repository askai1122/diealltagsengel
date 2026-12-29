import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/utils";

/** Image that drifts slowly inside its frame while the page scrolls. */
export function ParallaxImage({
  src,
  alt,
  className,
  priority = false,
  strength = 70,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-strength, strength]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-forest-deep", className)}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
        className="photo-warm absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover"
      />
    </div>
  );
}
