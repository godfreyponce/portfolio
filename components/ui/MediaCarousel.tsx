"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type SyntheticEvent } from "react";
import Image from "next/image";
import { ImageIcon, Pause, Play } from "lucide-react";
import { motion, useMotionValue, animate, useReducedMotion, type PanInfo } from "framer-motion";
import CarouselArrow from "@/components/ui/CarouselArrow";
import MediaLightbox from "@/components/ui/MediaLightbox";
import SingleLightbox from "@/components/ui/SingleLightbox";

export interface MediaItem {
  type: "image" | "youtube" | "video";
  src: string;
  alt?: string;
  /** The visible caption under the picture. Separate from alt: alt says what it shows, the
   *  caption says why it matters. */
  caption?: string;
  videoId?: string;
  fit?: "cover" | "contain";
  /** "cover" only: CSS object-position, e.g. "center 65%" to show more of the bottom. */
  position?: string;
  /** "video" only: the still shown until the first frame decodes. */
  poster?: string;
}

interface MediaCarouselProps {
  items: MediaItem[];
  title: string;
  /** Click-to-enlarge. Off by default. "slideshow" is the /projects overlay with paging (#49);
   *  "single" enlarges one slide with no paging, the homepage Lab card (#64). */
  expandable?: "slideshow" | "single";
  /** Sizes the picture box, e.g. "aspect-video". The caption panel then sits below it and the
   *  carousel grows to fit, so a phone's picture keeps its full size. Without it the carousel
   *  fills a fixed-height frame and each picture takes its own shape inside (#89). */
  stageClassName?: string;
}

export const IMAGE_SIZES = "(max-width: 767px) 100vw, 500px";

// Swipe release: Framer Motion's image-gallery example (|offset.x| * velocity.x beyond 10000),
// plus a distance fallback for slow drags (guess: half a slide).
export const SWIPE_POWER = 10000;
export const SWIPE_DISTANCE = 0.5;
// Snap spring: same Framer example.
const SPRING = { type: "spring", stiffness: 300, damping: 30 } as const;
// How far the track can be pulled past the ends (guess; Framer default 0.5 feels broken).
const DRAG_ELASTIC = 0.2;
// Trackpad: sum of deltaX that counts as intent (guess, checked in the #47 preview), and the
// silence that ends a gesture so macOS momentum events cannot fire a second slide
// (guess, must exceed the max gap between wheel events inside one swipe; preview readout).
export const WHEEL_FIRE_PX = 40;
export const WHEEL_QUIET_MS = 150;

export default function MediaCarousel({ items, title, expandable, stageClassName }: MediaCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  // Slides past `reach` are not mounted yet: the first loads with the page, each later one once
  // the visitor reaches the slide before it. Their boxes stay, so the track still measures.
  const [reach, setReach] = useState(1);
  // Each picture's own width / height, read when it loads, so its box fits it with no band.
  const [ratios, setRatios] = useState<Record<number, number>>({});
  // A visitor's play or pause per video slide; without one, video plays unless motion is reduced.
  const [videoChoice, setVideoChoice] = useState<Record<number, boolean>>({});
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  // The lightbox closes onto a slide that may mount in the same update, so focus moves after render.
  const pendingFocus = useRef<number | null>(null);
  const ytFrame = useRef<HTMLIFrameElement>(null);
  // A click that ends a drag must not open the lightbox. Set on drag/pan start, cleared a tick
  // after settle so the trailing click still sees it.
  const dragged = useRef(false);
  const slideButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const idx = useRef(0);
  const step = useRef(0);
  const wheel = useRef({ acc: 0, locked: false, last: 0 });

  const count = items?.length ?? 0;
  const hasMultiple = count > 1;
  const hasCaptions = items?.some((m) => m.caption) ?? false;
  // A framed slide sits its picture flush to the top and keeps a panel under it for the caption
  // and the dots (#89). A lone picture with no caption needs neither and fills the box.
  const framed = hasMultiple || hasCaptions;
  const videoOn = (i: number) => videoChoice[i] ?? !reduced;

  const snap = (index: number) => {
    const target = Math.max(0, Math.min(count - 1, index));
    if (target !== idx.current) setPlaying(null);
    idx.current = target;
    setCurrent(target);
    setReach((r) => Math.max(r, target + 1));
    animate(x, -target * step.current, reduced ? { duration: 0 } : SPRING);
  };
  const snapRef = useRef(snap);
  snapRef.current = snap;

  // Measure the distance between slides (slide width plus the gap) and keep the track aligned
  // when the container resizes. maxDrag feeds dragConstraints: the track is a flex container
  // whose slides overflow it, so its own box stays viewport-sized and a ref-based
  // dragConstraints would measure a zero-width range and pin the track in place.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const measure = () => {
      const slides = track.children;
      step.current =
        slides.length > 1
          ? (slides[1] as HTMLElement).offsetLeft - (slides[0] as HTMLElement).offsetLeft
          : viewport.clientWidth;
      setMaxDrag((count - 1) * step.current);
      x.set(-idx.current * step.current);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    measure();
    return () => ro.disconnect();
  }, [x, count]);

  // Trackpad. Native listener because React's onWheel is passive and preventDefault (which
  // stops the browser's back/forward swipe) would be ignored.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !hasMultiple) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical intent: let the page scroll
      e.preventDefault();
      const w = wheel.current;
      if (e.timeStamp - w.last > WHEEL_QUIET_MS) {
        w.acc = 0;
        w.locked = false;
      }
      w.last = e.timeStamp;
      if (w.locked) return;
      w.acc += e.deltaX;
      if (Math.abs(w.acc) >= WHEEL_FIRE_PX) {
        w.locked = true;
        snapRef.current(idx.current + Math.sign(w.acc));
      }
    };
    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [hasMultiple]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === current && videoOn(i)) v.play().catch(() => {});
      else v.pause();
    });
  });

  useEffect(() => {
    if (pendingFocus.current === null) return;
    slideButtons.current[pendingFocus.current]?.focus();
    pendingFocus.current = null;
  });

  if (!items || items.length === 0) return null;

  const fitBox = (i: number, w: number, h: number) => {
    if (w > 0 && h > 0) setRatios((r) => (r[i] ? r : { ...r, [i]: w / h }));
  };

  const settle = (_: unknown, info: PanInfo) => {
    const power = Math.abs(info.offset.x) * info.velocity.x;
    const far = Math.abs(info.offset.x) > step.current * SWIPE_DISTANCE;
    if (power < -SWIPE_POWER || (far && info.offset.x < 0)) snap(idx.current + 1);
    else if (power > SWIPE_POWER || (far && info.offset.x > 0)) snap(idx.current - 1);
    else snap(idx.current);
    setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    // The lightbox portal is a React child of this element, and portal events bubble through
    // the React tree, not the DOM tree: without this the overlay's arrow keys would page the
    // carousel underneath too.
    if (lightbox !== null) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      snap(idx.current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      snap(idx.current - 1);
    }
  };

  return (
    <div
      className="group/carousel relative flex h-full w-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={hasMultiple ? onKeyDown : undefined}
    >
      <div ref={viewportRef} className="relative w-full flex-1 overflow-hidden">
        {/* All slides stay mounted so images preload; the track slides horizontally. Every slide
            fills the frame: the #47 peek gutters read as a clipped slab in the homepage card's
            half-width column, so they came back out (#48). */}
        <motion.div
          ref={trackRef}
          className="flex h-full"
          style={{ x, touchAction: "pan-y" }}
          drag={hasMultiple && !reduced ? "x" : false}
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={DRAG_ELASTIC}
          dragMomentum={false}
          onDragStart={() => {
            dragged.current = true;
          }}
          onDragEnd={settle}
          onPanStart={hasMultiple && reduced ? () => { dragged.current = true; } : undefined}
          onPanEnd={hasMultiple && reduced ? settle : undefined}
        >
          {items.map((item, i) => {
            const active = i === current;
            const onLoad = (e: SyntheticEvent<HTMLImageElement>) =>
              fitBox(i, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight);
            const picture =
              i > reach ? null : item.type === "video" ? (
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  src={item.src}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => fitBox(i, e.currentTarget.videoWidth, e.currentTarget.videoHeight)}
                  aria-label={item.alt || title}
                  className="h-full w-full object-cover"
                />
              ) : item.fit === "contain" ? (
                <>
                  <Image
                    src={item.src}
                    alt=""
                    aria-hidden
                    fill
                    draggable={false}
                    className="scale-110 object-cover opacity-30 blur-2xl"
                    quality={30}
                    sizes={IMAGE_SIZES}
                  />
                  <Image
                    src={item.src}
                    alt={item.alt || title}
                    fill
                    draggable={false}
                    className="object-contain"
                    quality={90}
                    sizes={IMAGE_SIZES}
                    loading={i === 0 ? "eager" : undefined}
                    onLoad={onLoad}
                  />
                </>
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt || title}
                  fill
                  draggable={false}
                  className="object-cover"
                  style={item.position ? { objectPosition: item.position } : undefined}
                  quality={90}
                  sizes={IMAGE_SIZES}
                  loading={i === 0 ? "eager" : undefined}
                  onLoad={onLoad}
                />
              );
            return (
              <div
                key={`${item.src}-${i}`}
                className={`relative flex h-full w-full shrink-0 select-none flex-col ${
                  framed ? "bg-surface-raised" : ""
                } ${active ? "" : "pointer-events-none"}`}
                aria-hidden={!active}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    stageClassName
                      ? `${stageClassName} ${framed ? "border-b border-rule" : ""}`
                      : framed
                        ? "min-h-0 flex-[0_1_auto] border-b border-rule"
                        : "h-full"
                  }`}
                  style={framed && !stageClassName ? { aspectRatio: ratios[i] ?? 16 / 9 } : undefined}
                >
                  {item.type === "youtube" && item.videoId ? (
                    active ? (
                      <>
                        <iframe
                          ref={ytFrame}
                          className="h-full w-full border-0"
                          src={`https://www.youtube.com/embed/${item.videoId}?autoplay=0&mute=1&controls=1&loop=1&playlist=${item.videoId}&enablejsapi=1`}
                          title={title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                        {/* Pointer events that start inside a cross-origin iframe never reach the
                            track, so this layer catches them until the first click hands the video
                            to YouTube. */}
                        {hasMultiple && playing !== i && (
                          <div
                            aria-hidden
                            className="absolute inset-0 cursor-pointer"
                            onClick={() => {
                              if (dragged.current) return;
                              setPlaying(i);
                              ytFrame.current?.contentWindow?.postMessage(
                                JSON.stringify({ event: "command", func: "playVideo", args: [] }),
                                "https://www.youtube.com",
                              );
                            }}
                          />
                        )}
                      </>
                    ) : null
                  ) : item.src ? (
                    expandable ? (
                      <button
                        type="button"
                        ref={(el) => {
                          slideButtons.current[i] = el;
                        }}
                        tabIndex={active ? 0 : -1}
                        onClick={() => {
                          if (dragged.current) return;
                          setLightbox(i);
                        }}
                        aria-label={`Open ${item.alt || title} in a larger view`}
                        className="relative block h-full w-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink/40"
                      >
                        {picture}
                      </button>
                    ) : (
                      picture
                    )
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-ink-faint">
                      <ImageIcon size={36} strokeWidth={1.5} />
                      <span className="text-xs font-mono uppercase tracking-widest opacity-60">
                        {item.alt || "Drop image here"}
                      </span>
                    </div>
                  )}
                  {item.type === "video" && picture && (
                    // A sibling of the zoom button, never inside it, so it cannot open the lightbox.
                    <button
                      type="button"
                      tabIndex={active ? 0 : -1}
                      onClick={() => setVideoChoice((c) => ({ ...c, [i]: !videoOn(i) }))}
                      aria-label={videoOn(i) ? "Pause video" : "Play video"}
                      className="group/pause absolute bottom-1 right-1 z-10 flex h-11 w-11 items-center justify-center outline-none"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-rule bg-surface-raised/80 text-ink-muted backdrop-blur-sm group-focus-visible/pause:ring-2 group-focus-visible/pause:ring-ink/40">
                        {videoOn(i) ? <Pause size={14} /> : <Play size={14} />}
                      </span>
                    </button>
                  )}
                </div>
                {framed && (
                  <div
                    className={`${stageClassName ? "flex-none" : "flex-[1_0_auto]"} px-4 pt-2.5 text-sm text-ink-muted ${
                      hasMultiple ? "pb-9" : "pb-3"
                    }`}
                  >
                    {item.caption && <p>{item.caption}</p>}
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>

      {hasMultiple && (
        <>
          {current > 0 && <CarouselArrow direction="prev" onClick={() => snap(idx.current - 1)} />}
          {current < count - 1 && <CarouselArrow direction="next" onClick={() => snap(idx.current + 1)} />}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-9 items-center justify-center">
            <div className="pointer-events-auto flex items-center gap-1.5">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => snap(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    i === current ? "w-4 bg-ink" : "w-1.5 bg-ink-faint hover:bg-ink-subtle"
                  }`}
                />
              ))}
            </div>
            <span className="absolute right-4 font-mono text-[11px] tracking-[0.08em] text-ink-subtle tabular-nums">
              {current + 1} / {count}
            </span>
          </div>
        </>
      )}

      {lightbox !== null && expandable === "single" && (
        <SingleLightbox
          items={items}
          title={title}
          startIndex={lightbox}
          onClose={(closeIndex) => {
            setLightbox(null);
            snap(closeIndex);
            pendingFocus.current = closeIndex;
          }}
        />
      )}

      {lightbox !== null && expandable === "slideshow" && (
        <MediaLightbox
          items={items}
          title={title}
          startIndex={lightbox}
          onClose={(closeIndex) => {
            setLightbox(null);
            snap(closeIndex);
            // Focus moves in an effect after this render, when the slide's button exists. A
            // frame would strand focus on <body> in a hidden tab: requestAnimationFrame does not
            // fire there.
            pendingFocus.current = closeIndex;
          }}
        />
      )}
    </div>
  );
}
