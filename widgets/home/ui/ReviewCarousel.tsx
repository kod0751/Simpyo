"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ReviewCarouselProps {
  /* 화살표 왼쪽에 놓일 제목 영역 */
  header: ReactNode;
  /* 슬라이드로 보여줄 카드 목록 */
  children: ReactNode;
}

const DESKTOP_PER_PAGE = 3;

export function ReviewCarousel({ header, children }: ReviewCarouselProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(count > 1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function updateEdges() {
      if (!track) return;
      setCanPrev(track.scrollLeft > 1);
      setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
    }

    // 화면 크기가 바뀌면 한 화면에 보이는 개수도 바뀌므로 다시 계산한다 (observe 직후 1회 실행됨)
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function scrollPage(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;

    // 한 화면 = 보이는 너비 + 슬라이드 사이 간격 하나
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollBy({
      left: direction * (track.clientWidth + gap),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <>
      <div className="reveal active mb-16 items-end justify-between md:flex">
        {header}
        {count > 1 && (
          <div
            className={`mt-8 flex gap-3 md:mt-0 ${count <= DESKTOP_PER_PAGE ? "md:hidden" : ""}`}
          >
            <button
              type="button"
              aria-label="이전 후기"
              aria-controls="home-review-track"
              onClick={() => scrollPage(-1)}
              disabled={!canPrev}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 transition-all hover:bg-white/10 active:scale-95 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:active:scale-100"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="다음 후기"
              aria-controls="home-review-track"
              onClick={() => scrollPage(1)}
              disabled={!canNext}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white text-brand-900 transition-all hover:scale-105 active:scale-95 disabled:cursor-default disabled:opacity-30 disabled:hover:scale-100 disabled:active:scale-100"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        id="home-review-track"
        aria-label="이용 후기 목록"
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto"
      >
        {slides.map((slide, index) => (
          // 모바일 1개, md 이상 3개씩 보인다 (gap-6 = 1.5rem, 간격 2개 = 3rem)
          <div
            key={index}
            className="flex w-full shrink-0 snap-start md:w-[calc((100%-3rem)/3)]"
          >
            {slide}
          </div>
        ))}
      </div>
    </>
  );
}
