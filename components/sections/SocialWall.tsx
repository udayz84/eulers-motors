"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Eyebrow from "../ui/Eyebrow";
import CarouselArrows from "../ui/CarouselArrows";
import { useDraggableScroll } from "@/lib/hooks/useDraggableScroll";

export interface SocialPostItem {
  id?: string;
  youtubeUrl?: string | null;
  img?: string;
  duration?: string;
  author?: {
    name?: string;
    handle: string;
    avatar?: string;
    isOfficial?: boolean;
  };
  likes?: string;
  timeAgo?: string;
  linkTheme?: "dark" | "frosted";
}

function extractYouTubeId(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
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
      className="absolute inset-0 block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

const DEFAULT_POSTS: readonly SocialPostItem[] = [
  {
    id: "post-1",
    img: "/assets/social/post-c.png",
    duration: "02:14",
    author: {
      handle: "@eulermotors",
      isOfficial: true,
    },
    likes: "4,820 likes",
    timeAgo: "1 day ago",
    linkTheme: "frosted",
  },
  {
    id: "post-2",
    img: "/assets/social/post-d.png",
    duration: "01:48",
    author: {
      handle: "@eulermotors_drivers",
      isOfficial: true,
    },
    likes: "3,150 likes",
    timeAgo: "3 days ago",
    linkTheme: "frosted",
  },
  {
    id: "post-3",
    img: "/assets/social/post-e.png",
    duration: "00:58",
    author: {
      handle: "@eulermotors",
      isOfficial: true,
    },
    likes: "9,480 likes",
    timeAgo: "5 days ago",
    linkTheme: "frosted",
  },
  {
    id: "post-4",
    img: "/assets/social/post-b.jpg",
    duration: "02:45",
    author: {
      handle: "@eulermotors_fleet",
      isOfficial: true,
    },
    likes: "6,240 likes",
    timeAgo: "1 week ago",
    linkTheme: "frosted",
  },
  {
    id: "post-5",
    img: "/assets/social/post-a.jpg",
    duration: "02:55",
    author: {
      name: "Arjun Nair",
      handle: "@arjunnair_fleet",
      avatar: "/assets/social/avatar.png",
      isOfficial: false,
    },
    likes: "2,890 likes",
    timeAgo: "2 weeks ago",
    linkTheme: "dark",
  },
] as const;

export interface SocialWallProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  posts?: readonly SocialPostItem[] | SocialPostItem[];
}

/**
 * "See the trucks in action." (desktop 1:2008 · mobile 1:5058).
 * Instagram-style post cards with author chip, stats and CTA.
 */
export default function SocialWall({
  eyebrow = "From the road",
  title = "See the trucks in action.",
  description = "Real vehicles, real depots, filmed by our own team.",
  posts,
}: SocialWallProps = {}) {
  const currentPosts = posts !== undefined ? posts : DEFAULT_POSTS;

  // Clean unmount if empty collection intentionally provided by CMS
  if (currentPosts.length === 0) return null;

  const displayList = currentPosts;

  const [scrollProgress, setScrollProgress] = useState(0);
  const [ytMeta, setYtMeta] = useState<Record<string, { title: string; authorName?: string }>>({});
  const [activeVideo, setActiveVideo] = useState<{
    videoId: string;
    title: string;
    youtubeUrl: string;
  } | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);
  const isDraggingRef = useRef(false);
  const isInteractingRef = useRef(false);
  const isModalOpenRef = useRef(false);
  const interactionTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    isModalOpenRef.current = Boolean(activeVideo);
  }, [activeVideo]);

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

  useEffect(() => {
    const entries = currentPosts
      .map((p) => {
        const url = p.youtubeUrl || "";
        const id = extractYouTubeId(url);
        return id ? { id, url } : null;
      })
      .filter((x): x is { id: string; url: string } => Boolean(x));

    const unique = Array.from(new Map(entries.map((e) => [e.id, e])).values());
    if (unique.length === 0) return;

    let cancelled = false;
    Promise.all(
      unique.map(async ({ id, url }) => {
        try {
          const res = await fetch(
            `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`
          );
          if (!res.ok) return null;
          const json = (await res.json()) as { title?: string; author_name?: string };
          return { videoId: id, title: json.title || "", authorName: json.author_name };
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
  }, [currentPosts]);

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

  // Smooth desktop auto-scroll loop (continuous drift without pausing on hover)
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
        !isInteractingRef.current &&
        !isModalOpenRef.current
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

  return (
    <section ref={sectionRef} className="bg-white overflow-hidden" aria-label="From the road">
      {/* Figma 1:2008: 1440 frame · padding 60px 60px 20px · column ·
          items-center · gap 42. Header and post row are both 1280 wide inside
          the 1320 content box, so they center and start at x = 60 + 20 = 80.
          The row bleeds off the right edge (carousel), so it lives outside
          this padded container; its spacer anchors the first card on the same
          x=80 line as the heading. On wide screens (≥2233px, all 5 cards fit)
          the row centers instead, and the heading follows the first card
          (constant −396.33px = −316.33px group offset (2072.65−1440)/2 − 80px anchor) */}
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 pb-[20px] pt-10 lg:items-start lg:px-0 lg:pb-[42px] lg:pt-[60px]">
        <div className="flex w-full flex-col items-center gap-[14px] text-center lg:items-start lg:gap-4 lg:pl-[80px] min-[2233px]:-ml-[396.326px] lg:text-left">
          {eyebrow && <Eyebrow label={eyebrow} />}
          <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-1.04px] text-ink lg:text-[52px]">
            {title}
          </h2>
          <p className="text-[12px] text-ink lg:text-[16px] lg:leading-normal">
            {description}
          </p>
        </div>
      </div>

      {/* desktop row anchored at x=80, bleeding right */}
      <div className="w-full pb-[28px] lg:pb-[32px]">
        <div className="relative overflow-hidden">
          <div
            id="social-snap-row"
            ref={scrollRef}
            onScroll={() => {
              if (isDraggingRef.current) {
                pauseAutoScroll(600);
              }
            }}
            className="no-scrollbar flex w-full gap-[12px] overflow-x-auto snap-x snap-mandatory lg:snap-none lg:gap-[30.663px] cursor-grab active:cursor-grabbing"
          >
            {/* Spacers for alignment — the desktop spacer anchors the first card
                at x=80 on the 1440 frame (Figma 1:2008): frame margin + 49.337px
                spacer + 30.663px row gap = margin + 80px. Once the viewport fits
                all 5 cards (≥2233px) it hides and the row centers instead
                (justify-center on the snap-row). Mobile mirrors Customer
                Reviews: 20px gutter (the heading's px-5 content edge) minus the
                row's 12px gap, so the first card starts at exactly 20px */}
            <div aria-hidden className="shrink-0 lg:hidden" style={{ width: "calc(20px - 12px)" }} />
            <div
              aria-hidden
              className="desktop-spacer hidden shrink-0 lg:block min-[2233px]:hidden"
              style={{ width: "calc(max(0px, (100vw - 1440px) / 2) + 49.337px)" }}
            />

            {displayList.map((post, i) => {
              const originalIndex = i % currentPosts.length;
              const rawYoutubeUrl = post.youtubeUrl || "";
              const ytId = extractYouTubeId(rawYoutubeUrl);
              const meta = ytId ? ytMeta[ytId] : undefined;
              const ytTitle = meta?.title || "Euler Customer Story";
              const ytAuthor = meta?.authorName || "Euler Motors";

              if (ytId) {
                const openVideo = () => {
                  pauseAutoScroll(1200);
                  setActiveVideo({
                    videoId: ytId,
                    title: ytTitle,
                    youtubeUrl: rawYoutubeUrl,
                  });
                };

                return (
                  <article
                    key={`social-${i}-${ytId}`}
                    data-social-index={originalIndex}
                    onClick={openVideo}
                    className="group relative flex w-[310px] shrink-0 cursor-pointer snap-center flex-col overflow-clip rounded-[14.614px] bg-[#0B1220] shadow-[0_10px_30px_rgba(14,47,109,0.16)] sm:w-[360px] lg:w-[440px] lg:rounded-[20.442px]"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <YouTubeThumbnail videoId={ytId} alt={ytTitle} />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220] via-black/15 to-transparent"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openVideo();
                        }}
                        aria-label={`Play ${ytTitle}`}
                        className="absolute left-1/2 top-1/2 flex size-[52px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 shadow-lg ring-1 ring-white/30 backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-active:scale-95 lg:size-[60px]"
                      >
                        <YouTubeIcon className="size-7 lg:size-8" />
                      </button>
                    </div>

                    <div className="relative flex flex-1 flex-col justify-between gap-3 bg-gradient-to-b from-[#0B1220] to-[#060A14] px-4 pb-4 pt-3 lg:px-5 lg:pb-5">
                      <div className="flex flex-col gap-1">
                        <p className="line-clamp-2 font-display text-[15px] font-bold leading-snug tracking-[-0.3px] text-white lg:text-[17px]">
                          {ytTitle}
                        </p>
                        <span className="text-[12px] font-medium text-white/65 lg:text-[13px]">
                          {ytAuthor}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[12px] font-semibold text-white/95 backdrop-blur-md transition-colors group-hover:border-white/30 group-hover:bg-white/15">
                          <YouTubeIcon className="size-4 shrink-0" />
                          <span>Watch customer story</span>
                        </span>
                      </div>
                    </div>
                  </article>
                );
              }

              const duration = post.duration || "02:00";
              const author = post.author || { handle: "@eulermotors", isOfficial: true };
              const likes = post.likes || "4,820 likes";
              const timeAgo = post.timeAgo || "1 day ago";
              const linkTheme = post.linkTheme || "frosted";

              return (
                <article
                  key={`social-${i}`}
                  data-social-index={originalIndex}
                  className="relative h-[400px] w-[300px] shrink-0 snap-center overflow-clip rounded-2xl lg:h-[519.574px] lg:w-[390px] lg:rounded-[20.442px]"
                >
                  <Image
                    src={post.img || "/assets/social/post-c.png"}
                    alt="Euler trucks in action"
                    fill
                    sizes="400px"
                    priority={i < 4}
                    className="object-cover"
                  />
                  {/* scrim — mobile Figma (1:5068 bitmap): top-only darkening */}
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent lg:to-black/60" />

                  {/* instagram chip */}
                  <span className="absolute right-[13.5px] top-[13.5px] flex size-[30.2px] items-center justify-center rounded-[7.6px] border border-white/20 bg-white/20 backdrop-blur-[10px] lg:right-[26px] lg:top-6 lg:size-[41px] lg:rounded-[10.2px]">
                    <Image
                      src="/assets/social/icon-instagram2.svg"
                      alt=""
                      width={23}
                      height={23}
                      aria-hidden
                      className="size-[17px] lg:size-[23px]"
                    />
                  </span>

                  {/* time chip */}
                  <div className="absolute left-4 top-4 flex items-center justify-center rounded-full bg-white px-[6px] py-[2px] lg:px-2.5 lg:py-1">
                    <span className="text-[12px] font-semibold leading-none text-black lg:text-[14px]">
                      {duration}
                    </span>
                  </div>

                  {/* play button */}
                  <button
                    type="button"
                    aria-label="Play video"
                    className="absolute left-1/2 top-[calc(50%-20px)] -translate-x-1/2 cursor-pointer transition-transform hover:scale-110 active:scale-95"
                  >
                    <Image
                      src="/assets/reviews/play-figma.png"
                      alt=""
                      width={52}
                      height={52}
                      className="size-[42px] lg:size-[70.27px]"
                    />
                  </button>

                  {/* post info panel — frosted glass with white veil */}
                  <div className="absolute inset-x-[13.5px] bottom-3 rounded-[8px] bg-gradient-to-b from-white/[0.12] to-white/[0.38] p-[8px] backdrop-blur-[8px] lg:inset-x-4 lg:bottom-4 lg:rounded-[18px] lg:border lg:border-white/20 lg:p-4 lg:bg-none lg:bg-white/20 lg:backdrop-blur-[12px]">
                    <div className="flex flex-col gap-[6px] lg:gap-[16.6px]">
                      {/* Author row */}
                      <div className="flex w-[190px] items-center gap-[5.5px] lg:w-auto lg:gap-[8.9px]">
                        {author.isOfficial ? (
                          <span className="flex size-[18px] shrink-0 items-center justify-center rounded-[37px] bg-black lg:size-6 lg:rounded-full">
                            <Image
                              src="/assets/social/logo-small.svg"
                              alt=""
                              width={17}
                              height={3}
                              aria-hidden
                              className="h-[1.7px] w-[10.4px] lg:h-[2.8px] lg:w-[16.9px]"
                            />
                          </span>
                        ) : author.avatar ? (
                          <Image
                            src={author.avatar}
                            alt=""
                            width={20}
                            height={20}
                            className="size-[18px] rounded-[37px] lg:size-[20.4px] lg:rounded-full"
                          />
                        ) : null}
                        <span className="truncate text-[12px] font-medium text-white lg:text-[15.3px]">
                          {author.name || author.handle}
                        </span>
                      </div>

                      {/* Stats row */}
                      <div className="flex items-center gap-[7.9px] lg:gap-[12.8px]">
                        <span className="text-[12px] font-bold text-white lg:text-[12.8px]">
                          {likes}
                        </span>
                        <span aria-hidden className="size-[3.1px] rounded-full bg-white/50 lg:size-[5.1px]" />
                        <span className="text-[12px] font-bold text-white lg:text-[12.8px]">
                          {timeAgo}
                        </span>
                      </div>

                      {/* CTA button */}
                      {linkTheme === "dark" ? (
                        <a
                          href="https://www.instagram.com/eulermotors/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-[28px] w-fit self-start items-center justify-center gap-[7.4px] rounded-[8.6px] bg-ink px-[7.4px] lg:h-[40.9px] lg:gap-[10.2px] lg:rounded-[10.2px] lg:px-[15.3px] hover:bg-black transition-colors"
                        >
                          <span className="font-display text-[10px] font-semibold text-white lg:text-[15.3px]">
                            View on Instagram
                          </span>
                          <Image
                            src="/assets/social/post-arrow.svg"
                            alt=""
                            width={20}
                            height={13}
                            aria-hidden
                            className="h-[9.3px] w-[14.5px] lg:h-[12.8px] lg:w-[20px]"
                          />
                        </a>
                      ) : (
                        <a
                          href="https://www.instagram.com/eulermotors/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-[28px] w-fit self-start items-center justify-center rounded-[8.6px] border border-white/50 bg-[rgba(243,244,245,0.2)] px-[7.4px] backdrop-blur-[6.16px] lg:h-9 lg:rounded-[14px] lg:border-white/50 lg:bg-surface/20 lg:px-3 lg:backdrop-blur-[10px] hover:bg-white/30 transition-colors"
                        >
                          <span className="font-display text-[10px] font-semibold text-white lg:text-[14px]">
                            View on Instagram
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {/* End spacers: mobile gutter, desktop buffer so the last card is fully visible before maxScroll */}
            <div aria-hidden className="shrink-0 lg:hidden" style={{ width: "calc(20px - 12px)" }} />
            <div
              aria-hidden
              className="hidden shrink-0 lg:block"
              style={{
                width: "calc(max(24px, (100vw - 1440px) / 2 + 60px) + 80px)",
              }}
            />
          </div>

          {/* Right edge fade gradient */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-0 top-0 z-[5] hidden w-[180px] bg-gradient-to-l from-white to-transparent lg:block xl:w-[210px]"
          />

          {/* Arrows on both sides — Figma 3321:13434 / 3321:13436 */}
          <CarouselArrows
            rowId="social-snap-row"
            label="trucks in action"
            variant="blue"
            onStep={() => pauseAutoScroll(600)}
          />
        </div>

        {/* Progress Indicator Pill (Figma 3321:13258) */}
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center pt-6 pb-2 lg:pt-8 lg:pb-0">
          <div
            role="progressbar"
            aria-label="Social posts scroll progress"
            aria-valuenow={Math.round(scrollProgress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="flex h-5 w-[116.2px] items-center rounded-[14.4px] bg-[#ccc]/50 p-1"
          >
            <div
              className="h-full w-[29.891px] rounded-[23.04px] bg-[#121212] transition-transform duration-75 ease-out will-change-transform"
              style={{
                transform: `translateX(${scrollProgress * 78.308}px)`,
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
