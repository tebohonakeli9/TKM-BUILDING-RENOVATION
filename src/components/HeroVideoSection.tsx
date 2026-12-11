import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CONFIG } from '../config/siteConfig';
import {
  clamp01,
  computeSectionScrollProgress,
  easeVideoTime,
  shouldCommitVideoTime,
} from '../utils/siteHelpers';

const REVEAL_PROGRESS_THRESHOLD = 0.92;

export const HeroVideoSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoFailed, setVideoFailed] = useState(false);
  const [hasStartedScroll, setHasStartedScroll] = useState(false);
  const [textRevealed, setTextRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Refs for smooth rAF scrubbing without causing 60fps React re-renders
  const smoothedTimeRef = useRef(0);
  const targetTimeRef = useRef(0);
  const mobileModeRef = useRef(false);
  const mobilePlayedRef = useRef(false);
  const textRevealedRef = useRef(false);
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');

    const isReduced = motionQuery.matches;
    setReducedMotion(isReduced);

    // Phones/coarse touch devices (especially iOS) often stutter when scrubbing frame-by-frame
    const isSmallOrTouch = coarsePointerQuery.matches || window.innerWidth < 768;
    mobileModeRef.current = isSmallOrTouch;

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.playsInline = true;
      try {
        video.load();
      } catch {
        // Ignore load errors handled by onError
      }
    }

    if (isReduced) {
      setTextRevealed(true);
      textRevealedRef.current = true;
      setHasStartedScroll(true);
      hasScrolledRef.current = true;
    }

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        setTextRevealed(true);
        textRevealedRef.current = true;
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || videoFailed) return;

    let rafId = 0;
    let lastSeekStart = 0;
    let slowSeekCount = 0;

    const onLoadedMetadata = () => {
      if (!video.duration || !Number.isFinite(video.duration)) return;
      if (reducedMotion) {
        try {
          video.currentTime = Math.max(0, video.duration - 0.05);
        } catch {
          // Ignore seek errors
        }
      } else {
        try {
          video.currentTime = 0;
        } catch {
          // Ignore seek errors
        }
      }
    };

    const onSeeked = () => {
      if (lastSeekStart > 0) {
        const elapsed = performance.now() - lastSeekStart;
        lastSeekStart = 0;
        if (elapsed > 280 && mobileModeRef.current) {
          slowSeekCount += 1;
        }
      }
    };

    const onMobileEnded = () => {
      if (!video.duration || !Number.isFinite(video.duration)) return;
      try {
        video.pause();
        video.currentTime = Math.max(0, video.duration - 0.05);
      } catch {
        // Ignore
      }
      if (!textRevealedRef.current) {
        textRevealedRef.current = true;
        setTextRevealed(true);
      }
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('ended', onMobileEnded);

    const updateFromScroll = () => {
      if (reducedMotion) return;

      const rect = section.getBoundingClientRect();
      const progress = computeSectionScrollProgress(
        rect.top,
        rect.height,
        window.innerHeight
      );

      if ((progress > 0.01 || window.scrollY > 18) && !hasScrolledRef.current) {
        hasScrolledRef.current = true;
        setHasStartedScroll(true);
      } else if (progress <= 0.005 && window.scrollY <= 8 && hasScrolledRef.current) {
        hasScrolledRef.current = false;
        setHasStartedScroll(false);
      }

      // Mobile fallback mode: play muted once in full on scroll, then show text at the end
      if (mobileModeRef.current || slowSeekCount >= 2) {
        if (progress > 0.02 && !mobilePlayedRef.current) {
          mobilePlayedRef.current = true;
          video.play().catch(() => {
            // If autoplay-on-scroll is blocked, reveal based on scroll progress instead
            if (progress >= REVEAL_PROGRESS_THRESHOLD && !textRevealedRef.current) {
              textRevealedRef.current = true;
              setTextRevealed(true);
            }
          });
        }

        if (progress >= REVEAL_PROGRESS_THRESHOLD && !textRevealedRef.current) {
          textRevealedRef.current = true;
          setTextRevealed(true);
        }
        return;
      }

      // Desktop smooth scroll-scrubbing
      const duration = video.duration;
      if (duration && Number.isFinite(duration)) {
        const scrubProgress = clamp01(progress / REVEAL_PROGRESS_THRESHOLD);
        targetTimeRef.current = scrubProgress * Math.max(0, duration - 0.04);
      }

      const shouldShowText = progress >= REVEAL_PROGRESS_THRESHOLD;
      if (shouldShowText !== textRevealedRef.current) {
        textRevealedRef.current = shouldShowText;
        setTextRevealed(shouldShowText);
      }
    };

    const tick = () => {
      if (!reducedMotion && !mobileModeRef.current && slowSeekCount < 2) {
        const duration = video.duration;
        if (duration && Number.isFinite(duration) && video.readyState >= 1) {
          smoothedTimeRef.current = easeVideoTime(
            smoothedTimeRef.current,
            targetTimeRef.current,
            0.15
          );
          if (shouldCommitVideoTime(video.currentTime, smoothedTimeRef.current, 0.03)) {
            lastSeekStart = performance.now();
            try {
              video.currentTime = smoothedTimeRef.current;
            } catch {
              // Ignore invalid seek state
            }
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateFromScroll);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('ended', onMobileEnded);
    };
  }, [reducedMotion, videoFailed]);

  const showOverlayContent = videoFailed || reducedMotion || textRevealed;

  return (
    <section
      id="home"
      ref={sectionRef}
      data-testid="hero-section"
      data-text-revealed={showOverlayContent ? 'true' : 'false'}
      onContextMenu={(e) => e.preventDefault()}
      className={
        videoFailed || reducedMotion
          ? 'relative min-h-[calc(100vh-4rem)]'
          : 'relative h-[300vh] md:h-[400vh]'
      }
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#0C1A4B]">
        {/* Background video or fallback navy-to-blue gradient */}
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={CONFIG.homeVideo}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload noplaybackrate"
            aria-label="Time-lapse video of TKM Building and Renovation constructing a modern home"
            onError={() => setVideoFailed(true)}
            onContextMenu={(e) => e.preventDefault()}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0C1A4B] via-[#113173] to-[#1B8FDB]"
          />
        )}

        {/* Soft directional scrim fades in ONLY after text appears, keeping the building bright and clear */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-r from-[#07102E]/88 via-[#0C1A4B]/48 to-transparent transition-opacity duration-500 pointer-events-none ${
            showOverlayContent ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Initial Scroll hint at the bottom — fades out once visitor starts scrolling */}
        {!videoFailed && !reducedMotion && (
          <div
            aria-hidden={hasStartedScroll || showOverlayContent}
            className={`absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 px-4 py-2 rounded-full bg-[#0C1A4B]/80 backdrop-blur-sm text-white pointer-events-none transition-opacity duration-300 ${
              hasStartedScroll || showOverlayContent ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-4 h-4 text-[#5BB8F0] animate-scroll-hint" />
          </div>
        )}

        {/* Final-frame headline & CTAs — hidden until final frame */}
        <div
          className={`relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center transition-all duration-500 ease-out ${
            showOverlayContent
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-6 pointer-events-none'
          }`}
          aria-hidden={!showOverlayContent}
        >
          <div className="max-w-3xl">
            <div className="w-10 h-1 bg-[#1B8FDB] rounded-full mb-3" aria-hidden="true" />
            <p className="text-sm sm:text-base font-medium text-[#E0F2FE] tracking-wide mb-3">
              {CONFIG.heroEyebrow}
            </p>

            <h1 className="font-display-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-4">
              <span className="block text-white">{CONFIG.heroTitleLine1}</span>
              <span className="block text-[#1B8FDB]">{CONFIG.heroTitleLine2}</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/90 font-normal max-w-xl mb-7 leading-relaxed">
              {CONFIG.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#services"
                tabIndex={showOverlayContent ? 0 : -1}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#1B8FDB] hover:bg-[#5BB8F0] hover:text-[#0C1A4B] text-white text-sm sm:text-base font-semibold transition-colors duration-150 shadow-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Our Services
              </a>
              <a
                href="#contact"
                tabIndex={showOverlayContent ? 0 : -1}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border-2 border-white text-white hover:bg-white hover:text-[#0C1A4B] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5BB8F0]"
              >
                Get a Quote
              </a>
            </div>

            <div className="inline-block border-t border-[#5BB8F0]/50 pt-3">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-white/85">
                {CONFIG.heroStrip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
