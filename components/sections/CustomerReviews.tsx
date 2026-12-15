"use client";

import { VERIFY_CMS } from "@/lib/strapi/client";
import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Eyebrow from "../ui/Eyebrow";
import CarouselArrows from "../ui/CarouselArrows";
import { useDraggableScroll } from "@/lib/hooks/useDraggableScroll";

export interface ReviewItem {
  id?: number;
  documentId?: string;
  youtubeUrl?: string | null;
  customerName?: string;
  roleOrCompany?: string;
  location?: string;
  quote?: string;
  rating?: number;
  savingsMonthly?: string;
  videoDuration?: string;
  storyImage?: { url: string } | string;
  overlayImage?: { url: string } | string | null;
  avatarImage?: { url: string } | string;
  video?: { url: string } | string;
  videoUrl?: string | null;
  order?: number;
}

export interface CustomerReviewsProps {
  autoScrollOnMobile?: boolean;
  eyebrow?: string;
  title?: string;
  description?: string;
  reviews?: ReviewItem[];
}

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    customerName: "Saurabh Patil",
    roleOrCompany: "Fleet Owner",
    rating: 4.9,
    quote: "14 gaadi hain. Diesel ka kharcha hi khatam ho gaya.",
    savingsMonthly: "₹41,000 saved a month",
    videoDuration: "02:32",
    storyImage: { url: "/assets/reviews/story-a.webp" },
    overlayImage: { url: "/assets/reviews/story-b.webp" },
    avatarImage: { url: "/assets/reviews/avatar.png" },
  },
  {
    customerName: "Saurabh Patil",
    roleOrCompany: "Fleet Owner",
    rating: 4.9,
    quote: "14 gaadi hain. Diesel ka kharcha hi khatam ho gaya.",
    savingsMonthly: "₹41,000 saved a month",
    videoDuration: "02:32",
    storyImage: { url: "/assets/reviews/story-a.webp" },
    overlayImage: { url: "/assets/reviews/story-c.webp" },
    avatarImage: { url: "/assets/reviews/avatar.png" },
  },
  {
    customerName: "Saurabh Patil",
    roleOrCompany: "Fleet Owner",
    rating: 4.9,
    quote: "14 gaadi hain. Diesel ka kharcha hi khatam ho gaya.",
    savingsMonthly: "₹41,000 saved a month",
    videoDuration: "02:32",
    storyImage: { url: "/assets/reviews/story-a.webp" },
    overlayImage: { url: "/assets/reviews/story-d.webp" },
    avatarImage: { url: "/assets/reviews/avatar.png" },
  },
  {
    customerName: "Saurabh Patil",
    roleOrCompany: "Fleet Owner",
    rating: 4.9,
    quote: "14 gaadi hain. Diesel ka kharcha hi khatam ho gaya.",
    savingsMonthly: "₹41,000 saved a month",
    videoDuration: "02:32",
    storyImage: { url: "/assets/reviews/story-a.webp" },
    avatarImage: { url: "/assets/reviews/avatar.png" },
  },
  {
    customerName: "Saurabh Patil",
    roleOrCompany: "Fleet Owner",
    rating: 4.9,
    quote: "14 gaadi hain. Diesel ka kharcha hi khatam ho gaya.",
    savingsMonthly: "₹41,000 saved a month",
    videoDuration: "02:32",
    storyImage: { url: "/assets/reviews/story-a.webp" },
    avatarImage: { url: "/assets/reviews/avatar.png" },
  },
];

import { mediaUrl } from "@/lib/strapi/client";

function getMediaUrl(img?: any): string | null {
  if (!img) return null;
  const url = mediaUrl(img);
  return url || null;
}

function extractYouTubeId(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function formatYouTubeDisplayLink(url: string, videoId: string): string {
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, "")}${u.pathname}${u.search}`;
  } catch {
    return `youtube.com/watch?v=${videoId}`;
  }
}

function YouTubeIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
      <path
        d="M23.498 6.186a2.994 2.994 0 0 0-2.108-2.12C19.53 3.56 12 3.56 12 3.56s-7.53 0-9.39.506A2.994 2.994 0 0 0 .502 6.186C0 8.057 0 12 0 12s0 3.943.502 5.814a2.994 2.994 0 0 0 2.108 2.12C4.47 20.44 12 20.44 12 20.44s7.53 0 9.39-.506a2.994 2.994 0 0 0 2.108-2.12C24 15.943 24 12 24 12s0-3.943-.502-5.814Z"
        fill="#FF0000"
      />
      <path d="M9.6 15.568V8.432L15.818 12 9.6 15.568Z" fill="#FFFFFF" />
    </svg>
  );
}

function YouTubeThumbnail({ videoId, alt }: { videoId: string; alt: string }) {
  const [src, setSrc] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);

  useEffect(() => {
    setSrc(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);
  }, [videoId]);

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (!src.endsWith("/mqdefault.jpg")) {
          setSrc(`https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`);
        }
      }}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

/**
 * Customer reviews (desktop 1:1669 · mobile 1:4828).
 * Instagram-story shaped testimonial cards (300/400 aspect) with play buttons.
 * Desktop: continuous infinite auto-scrolling marquee.
 * Mobile: touch swipeable snap row by hand (no auto-scroll on mobile).
 */
export default function CustomerReviews({
  autoScrollOnMobile = false,
  eyebrow = "Customers",
  title = "Customer reviews",
  description = "Watch real customers share their experience with Euler Motors.",
  reviews,
}: CustomerReviewsProps = {}) {
  const currentReviews = VERIFY_CMS
    ? reviews ?? []
    : reviews !== undefined
    ? reviews
    : DEFAULT_REVIEWS;

  // Clean unmount if empty collection intentionally provided by CMS
  if (currentReviews.length === 0) return null;

  // Repeat collection to provide comfortable desktop scroll runway
  const repeats = Math.max(2, Math.ceil(12 / currentReviews.length));
  const displayList = Array.from({ length: repeats }).flatMap(() => currentReviews);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [ytMeta, setYtMeta] = useState<Record<string, { title: string; authorName?: string }>>({});
  const [activeVideo, setActiveVideo] = useState<{
    videoId: string;
    title: string;
    youtubeUrl: string;
  } | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true); // Default true so it does not delay starting
  const isDraggingRef = useRef(false);
  const isInteractingRef = useRef(false);
  const interactionTimerRef = useRef<NodeJS.Timeout | null>(null);

  const updateProgress = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max > 0) {
      setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / max)));
    } else {
      setScrollProgress(0);
    }
  }, []);

  const pauseAutoScroll = useCallback((duration = 600) => {
    isInteractingRef.current = true;
    if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    interactionTimerRef.current = setTimeout(() => {
      isInteractingRef.current = false;
    }, duration);
  }, []);

  useDraggableScroll(scrollRef, {
    onDragStart: () => {
      isDraggingRef.current = true;
      pauseAutoScroll(600);
    },
    onDragEnd: () => {
      isDraggingRef.current = false;
      pauseAutoScroll(400);
      updateProgress();
    },
  });

  // Track initial scroll progress and attach resize/scroll sync
  useEffect(() => {
    updateProgress();
    const row = scrollRef.current;
    if (!row) return;

    const onStep = () => pauseAutoScroll(600);

    row.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    row.addEventListener("carousel-step", onStep);

    return () => {
      row.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      row.removeEventListener("carousel-step", onStep);
    };
  }, [updateProgress, pauseAutoScroll]);

  // Section visibility tracking via IntersectionObserver
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Check immediate visibility in case already in viewport
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      isVisibleRef.current = true;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Smooth desktop auto-scroll loop (pausing on hover, drag, or arrow clicks)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let rafId: number;
    let lastTime: number | null = null;
    let accumulator = 0;
    const speed = 50; // pixels per second

    const step = (now: number) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;
      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (
        isDesktop &&
        !reducedMotion &&
        isVisibleRef.current &&
        !isDraggingRef.current &&
        !isInteractingRef.current
      ) {
        accumulator += speed * dt;
        if (accumulator >= 1) {
          const px = Math.floor(accumulator);
          const maxScroll = container.scrollWidth - container.clientWidth;
          if (container.scrollLeft < maxScroll - 1) {
            container.scrollLeft = Math.min(maxScroll, container.scrollLeft + px);
            accumulator -= px;
            updateProgress();
          } else {
            accumulator = 0;
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    };
  }, [updateProgress]);

  // Fetch YouTube oEmbed title/author automatically for YouTube-backed reviews
  useEffect(() => {
    const entries = currentReviews
      .map((r) => {
        const rawUrl = r.youtubeUrl || r.videoUrl;
        const videoId = extractYouTubeId(rawUrl);
        return rawUrl && videoId ? { rawUrl, videoId } : null;
      })
      .filter((x): x is { rawUrl: string; videoId: string } => Boolean(x));

    const unique = Array.from(new Map(entries.map((e) => [e.videoId, e])).values());
    if (unique.length === 0) return;

    let cancelled = false;
    Promise.all(
      unique.map(async ({ rawUrl, videoId }) => {
        try {
          const res = await fetch(
            `https://www.youtube.com/oembed?url=${encodeURIComponent(rawUrl)}&format=json`
          );
          if (!res.ok) return null;
          const data = await res.json();
          return {
            videoId,
            title: typeof data.title === "string" ? data.title : "",
            authorName: typeof data.author_name === "string" ? data.author_name : undefined,
          };
        } catch {
          return null;
        }
      })
    ).then((results) => {
      if (cancelled) return;
      const next: Record<string, { title: string; authorName?: string }> = {};
      for (const item of results) {
        if (item && item.title) {
          next[item.videoId] = { title: item.title, authorName: item.authorName };
        }
      }
      if (Object.keys(next).length > 0) {
        setYtMeta((prev) => ({ ...prev, ...next }));
      }
    });

    return () => {
      cancelled = true;
    };
  }, [currentReviews]);

  // Close YouTube modal on Escape and lock background scroll while open
  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo]);

  return (
    <section ref={sectionRef} className="bg-white overflow-hidden" aria-label="Customer reviews">
      {/* Figma 1:1669 root — width 1440 · padding 62px 60px · flex-col ·
          items-center · justify-center · gap 42px. Heading row (1:1670) is w-1280,
          centered in the 1320px content box → text starts at x=80 on desktop. */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 sm:px-8 pb-[24px] pt-10 sm:pt-12 lg:justify-center lg:px-[60px] lg:pb-[42px] lg:pt-[62px]">
        <div className="flex w-full max-w-[1280px] flex-col items-center gap-[14px] text-center lg:gap-4">
          {eyebrow && <Eyebrow label={eyebrow} />}
          <h2 className="font-display text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-1.04px] text-ink lg:text-[52px]">
            {title}
          </h2>
          <p className="max-w-[580px] text-[12px] sm:text-[14px] text-ink lg:text-[16px] lg:leading-normal">
            {description}
          </p>
        </div>
      </div>

      {/* Cards: touch snap-scroll on mobile, draggable + auto-scrolling on desktop */}
      <div className="w-full pb-[42px] lg:pb-[62px]">
        <div className="relative overflow-hidden">
          <div
            id="reviews-snap-row"
            ref={scrollRef}
            onScroll={() => {
              if (isDraggingRef.current) {
                pauseAutoScroll();
              }
            }}
            className="no-scrollbar flex w-full gap-[13px] overflow-x-auto snap-x snap-mandatory lg:snap-none lg:gap-6 cursor-grab active:cursor-grabbing"
          >
            {/* Spacers for alignment — they mirror the header row's left edge so
                the first card starts under the heading on desktop (x=80) */}
            <div aria-hidden className="shrink-0 lg:hidden" style={{ width: "calc(20px - 13px)" }} />
            <div
              aria-hidden
              className="desktop-spacer hidden shrink-0 lg:block"
              style={{
                width:
                  "calc(max(0px, (100vw - 1440px) / 2) + max(0px, (min(100vw, 1440px) - 1400px) / 2) + 36px)",
              }}
            />

            {displayList.map((item, i) => {
              const rawYoutubeUrl = item.youtubeUrl || item.videoUrl || "";
              const ytId = extractYouTubeId(rawYoutubeUrl);
              const meta = ytId ? ytMeta[ytId] : undefined;
              const baseImage =
                getMediaUrl(item.storyImage) ||
                (ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : "/assets/reviews/story-a.webp");
              const overlayImage = getMediaUrl(item.overlayImage);
              const avatarUrl = getMediaUrl(item.avatarImage) || "/assets/reviews/avatar.png";
              const cleanQuote = item.quote ? item.quote.replace(/^["“”']|["“”']$/g, "") : "";
              const displayTitle =
                cleanQuote || meta?.title || item.customerName || "Euler Customer Story";
              const displaySubtitle = item.roleOrCompany || meta?.authorName || "";
              const displayLink = ytId ? formatYouTubeDisplayLink(rawYoutubeUrl, ytId) : "";
              const openVideo = () => {
                if (!ytId) return;
                pauseAutoScroll(1200);
                setActiveVideo({
                  videoId: ytId,
                  title: displayTitle,
                  youtubeUrl: rawYoutubeUrl,
                });
              };

              if (ytId) {
                return (
                  <article
                    key={`review-${i}-${ytId}`}
                    className="flex w-[310px] shrink-0 snap-center flex-col overflow-hidden rounded-[16px] border border-[#e5e7eb] bg-white shadow-[0_6px_24px_rgba(14,47,109,0.08)] sm:w-[360px] lg:w-[440px] lg:rounded-[18px]"
                  >
                    <button
                      type="button"
                      onClick={openVideo}
                      aria-label={`Play ${displayTitle}`}
                      className="group relative aspect-video w-full cursor-pointer overflow-hidden bg-black focus:outline-none"
                    >
                      <YouTubeThumbnail videoId={ytId} alt={displayTitle} />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/25"
                      />
                      <span className="absolute left-1/2 top-1/2 flex size-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 shadow-lg ring-1 ring-white/30 backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-active:scale-95 lg:size-[60px]">
                        <YouTubeIcon className="size-7 lg:size-8" />
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                      <div className="flex flex-col gap-1">
                        <p className="line-clamp-2 font-display text-[15px] font-semibold leading-snug text-ink lg:text-[16px]">
                          {displayTitle}
                        </p>
                        {displaySubtitle && (
                          <span className="text-[12px] font-medium text-ink/60">
                            {displaySubtitle}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={openVideo}
                        aria-label={`Open YouTube video: ${displayTitle}`}
                        className="flex w-full cursor-pointer items-center gap-2 rounded-[10px] border border-black/10 bg-[#f6f7f9] px-3 py-2 text-left text-ink transition-colors hover:border-black/25 hover:bg-[#eef1f5]"
                      >
                        <YouTubeIcon className="size-5 shrink-0" />
                        <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-ink/85 lg:text-[13px]">
                          {displayLink}
                        </span>
                      </button>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={`review-${i}-${item.customerName || "story"}`}
                  className="relative aspect-[300/400] h-[466.667px] w-[350px] shrink-0 snap-center overflow-clip rounded-[14.614px] lg:h-[485.645px] lg:w-auto lg:rounded-[20.442px]"
                >
                  <Image
                    src={baseImage}
                    alt={displayTitle}
                    fill
                    sizes="400px"
                    priority={i < 4}
                    className="object-cover"
                  />
                  {overlayImage && (
                    <Image
                      src={overlayImage}
                      alt=""
                      fill
                      sizes="400px"
                      priority={i < 4}
                      className="object-cover"
                    />
                  )}

                  {/* Dark + graded frost overlay so thumbnails and links remain crisp */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[80%] bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-white/10 backdrop-blur-[14px] [mask-image:linear-gradient(to_top,black_0%,rgba(0,0,0,0.85)_25%,rgba(0,0,0,0.45)_55%,transparent_90%)]"
                  />

                  {/* quote / YouTube title + link + author */}
                  <div className="absolute inset-x-4 bottom-4 flex flex-col gap-[12px] lg:inset-x-4 lg:bottom-4">
                    {/* savings chip */}
                    {item.savingsMonthly && (
                      <div className="flex h-[25.5px] w-fit items-center gap-[6.5px] rounded-[20.442px] border border-chip-green bg-chip-green/25 py-[7.7px] pl-[6.5px] pr-[15.3px] backdrop-blur-[12.8px] lg:h-[25.553px]">
                        <Image
                          src="/assets/reviews/icon-chat.svg"
                          alt=""
                          width={14}
                          height={9}
                          aria-hidden
                          className="h-[8.688px] w-[13.799px] -scale-y-100"
                        />
                        <span className="whitespace-nowrap text-[12.776px] font-bold leading-[1.15] tracking-[-0.2555px] text-white">
                          {item.savingsMonthly}
                        </span>
                      </div>
                    )}

                    {ytId ? (
                      <>
                        <p className="line-clamp-2 text-[15.2px] font-bold leading-snug tracking-[-0.3px] text-white lg:text-[17.5px]">
                          {displayTitle}
                        </p>
                        {displaySubtitle && (
                          <span className="text-[12px] font-medium text-white/75 lg:text-[13px]">
                            {displaySubtitle}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={openVideo}
                          aria-label={`Open YouTube video: ${displayTitle}`}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-[10px] border border-white/25 bg-black/55 px-3 py-2 text-left text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-black/75"
                        >
                          <YouTubeIcon className="size-5 shrink-0" />
                          <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-white/95 lg:text-[13px]">
                            {displayLink}
                          </span>
                        </button>
                      </>
                    ) : (
                      <>
                        {cleanQuote && (
                          <p className="text-[15.2px] font-bold leading-normal tracking-[-0.3577px] text-white lg:text-[17.887px]">
                            &quot;{cleanQuote}&quot;
                          </p>
                        )}

                        {(item.customerName || item.roleOrCompany) && (
                          <div className="flex items-center gap-3">
                            <Image
                              src={avatarUrl}
                              alt=""
                              width={31}
                              height={31}
                              className="h-[30.663px] w-[30.663px] rounded-full object-cover lg:h-[30.663px] lg:w-[30.663px]"
                            />
                            <div className="flex flex-col gap-[5px]">
                              <div className="flex items-center gap-[9px]">
                                {item.customerName && (
                                  <span className="text-[13px] font-bold text-white lg:text-[16px]">{item.customerName}</span>
                                )}
                                {item.customerName && item.roleOrCompany && (
                                  <span aria-hidden className="size-[6px] rounded-full bg-ink/20" />
                                )}
                                {item.roleOrCompany && (
                                  <span className="text-[13px] font-medium text-white/50 lg:text-[12px]">{item.roleOrCompany}</span>
                                )}
                              </div>
                              {typeof item.rating === "number" && (
                                <div className="flex items-center gap-[5px]">
                                  <span className="flex items-center gap-1">
                                    {[0, 1, 2, 3].map((s) => (
                                      <Image key={s} src="/assets/reviews/star.svg" alt="" width={12} height={12} aria-hidden className="size-3" />
                                    ))}
                                    <Image src="/assets/reviews/star-half.svg" alt="" width={12} height={12} aria-hidden className="size-3" />
                                  </span>
                                  <span className="font-inter text-[13px] font-medium leading-none tracking-[-0.5px] text-white lg:text-[10px]">
                                    {item.rating.toFixed(1)}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* time chip */}
                  {item.videoDuration && (
                    <div className="absolute left-4 top-4 flex items-center justify-center rounded-[54.247px] bg-white px-[6.51px] py-[2.17px] lg:rounded-full lg:px-2.5 lg:py-1">
                      <span className="font-sans text-[13.019px] font-semibold leading-normal text-black lg:text-[14px] lg:font-bold">
                        {item.videoDuration}
                      </span>
                    </div>
                  )}

                  {/* play button */}
                  <button
                    type="button"
                    onClick={openVideo}
                    aria-label={displayTitle ? `Play ${displayTitle}` : "Play customer story"}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-110 active:scale-95"
                  >
                    {ytId ? (
                      <span className="flex size-[54px] items-center justify-center rounded-full bg-black/60 shadow-lg ring-1 ring-white/30 backdrop-blur-sm lg:size-[64px]">
                        <YouTubeIcon className="size-8 lg:size-9" />
                      </span>
                    ) : (
                      <Image
                        src="/assets/reviews/play-figma.png"
                        alt=""
                        width={52}
                        height={52}
                        className="size-[37px] lg:size-[52px]"
                      />
                    )}
                  </button>
                </article>
              );
            })}
            <div aria-hidden className="shrink-0 lg:hidden" style={{ width: "20px" }} />
            <div
              aria-hidden
              className="hidden shrink-0 lg:block"
              style={{
                width: "calc(max(24px, (100vw - 1440px) / 2 + 60px) + 80px)",
              }}
            />
          </div>

          {/* Right edge fade gradient (Figma 3321:13208) */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-0 top-0 z-[5] hidden w-[180px] bg-gradient-to-l from-white to-transparent lg:block xl:w-[210px]"
          />

          {/* Arrows on both sides — Figma 3321:13434 / 3321:13436 */}
          <CarouselArrows
            rowId="reviews-snap-row"
            label="customer reviews"
            variant="blue"
            onStep={() => pauseAutoScroll(600)}
          />
        </div>

        {/* Carousel Progress Indicator Pill (Figma 3321:13258) */}
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center pt-6 pb-2 lg:pt-8 lg:pb-0">
          <div
            role="progressbar"
            aria-label="Customer reviews scroll progress"
            aria-valuenow={Math.round(scrollProgress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="flex h-5 w-[116.2px] items-center rounded-[14.4px] bg-[#ccc]/50 p-1"
          >
            <div
              className="h-full w-[29.891px] rounded-[23.04px] bg-[#121212] transition-transform duration-75 ease-out will-change-transform"
              style={{
                transform: `translateX(${scrollProgress * (116.199 - 8 - 29.891)}px)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Centered responsive YouTube modal popup */}
      {activeVideo &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6 lg:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[960px] flex-col overflow-hidden rounded-2xl bg-[#111] shadow-2xl ring-1 ring-white/15"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <YouTubeIcon className="size-5 shrink-0" />
                  <p className="truncate text-[14px] font-semibold text-white sm:text-[15px]">
                    {activeVideo.title}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={activeVideo.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden rounded-md border border-white/20 px-2.5 py-1 text-[12px] font-medium text-white/85 transition-colors hover:border-white/40 hover:text-white sm:inline-block"
                  >
                    Open on YouTube
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    aria-label="Close video"
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <svg viewBox="0 0 24 24" className="size-4" stroke="currentColor" strokeWidth={2.2} fill="none">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&playsinline=1&rel=0`}
                  title={activeVideo.title}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
