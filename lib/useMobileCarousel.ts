"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface UseMobileCarouselOptions {
  itemCount: number;
  /** Carousel auto-scrolls only below this viewport width (px). Default 768. */
  maxWidth?: number;
  /** Interval between slides in ms. Default 3500. */
  intervalMs?: number;
  /** Pause auto-scroll externally (e.g. when a modal is open). */
  pausedExternally?: boolean;
  /** Horizontal scroll padding offset in px on mobile. Default 16. */
  scrollPadding?: number;
}

/**
 * Shared hook for horizontal snap carousels that auto-scroll smoothly on smaller viewports
 * while pausing on pointer/touch interaction, modal open, or offscreen visibility.
 */
export function useMobileCarousel({
  itemCount,
  maxWidth = 768,
  intervalMs = 3500,
  pausedExternally = false,
  scrollPadding = 16,
}: UseMobileCarouselOptions) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const activeSlideRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const resumeTimerRef = useRef<number | null>(null);

  const updateSlide = useCallback((idx: number) => {
    activeSlideRef.current = idx;
    setActiveSlide(idx);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isPaused || pausedExternally || !isInView || itemCount <= 1) return;
    if (typeof window === "undefined") return;

    const timer = window.setInterval(() => {
      if (window.innerWidth >= maxWidth) return;
      const el = trackRef.current;
      if (!el) return;

      const next = (activeSlideRef.current + 1) % itemCount;
      const target = el.children[next] as HTMLElement | undefined;
      if (target) {
        el.scrollTo({
          left: Math.max(0, target.offsetLeft - el.offsetLeft - scrollPadding),
          behavior: "smooth",
        });
      }
      updateSlide(next);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPaused, pausedExternally, isInView, itemCount, maxWidth, intervalMs, scrollPadding, updateSlide]);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || typeof window === "undefined" || window.innerWidth >= maxWidth) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || "16") || 16;
    const step = card.offsetWidth + gap;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      updateSlide(Math.min(Math.max(0, idx), Math.max(0, itemCount - 1)));
    }
  }, [itemCount, maxWidth, updateSlide]);

  const scrollToSlide = useCallback(
    (idx: number) => {
      const el = trackRef.current;
      if (!el) return;
      const target = el.children[idx] as HTMLElement | undefined;
      if (target) {
        el.scrollTo({
          left: Math.max(0, target.offsetLeft - el.offsetLeft - scrollPadding),
          behavior: "smooth",
        });
        updateSlide(idx);
      }
    },
    [scrollPadding, updateSlide]
  );

  const interactionProps = {
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
    onTouchStart: () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
      setIsPaused(true);
    },
    onTouchEnd: () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
      resumeTimerRef.current = window.setTimeout(() => setIsPaused(false), 4500);
    },
  };

  return {
    trackRef,
    activeSlide,
    setActiveSlide: updateSlide,
    handleScroll,
    scrollToSlide,
    interactionProps,
  };
}
