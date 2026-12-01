import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselArrowProps {
  direction: "prev" | "next";
  onClick: () => void;
}

// A 44px tap target around the 32px circle. Shown on hover or focus with a mouse, and always on
// touch screens, which have no hover (#89).
export default function CarouselArrow({ direction, onClick }: CarouselArrowProps) {
  const isPrev = direction === "prev";
  const Icon = isPrev ? ChevronLeft : ChevronRight;
  return (
    <button
      onClick={onClick}
      aria-label={isPrev ? "Previous slide" : "Next slide"}
      className={`group/arrow absolute ${isPrev ? "left-0.5" : "right-0.5"} top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center opacity-0 outline-none transition-opacity group-focus-within/carousel:opacity-100 group-hover/carousel:opacity-100 [@media(hover:none)]:opacity-100`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-surface-raised/80 backdrop-blur-sm group-hover/arrow:bg-surface-raised group-focus-visible/arrow:ring-2 group-focus-visible/arrow:ring-ink/40">
        <Icon size={16} className="text-ink-muted" />
      </span>
    </button>
  );
}
