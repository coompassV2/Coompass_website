import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HeroPlaybackControl } from "@/components/home/HeroPlaybackControl";
import {
  HERO_POSTERS,
  HERO_VIDEOS,
  getHeroPlaybackPausedByUser,
  getSessionHeroVideoVariant,
  hasTrackedHeroVideoView,
  isDesktopVideoEligible,
  markHeroVideoViewTracked,
  setHeroPlaybackPausedByUser,
  subscribeHeroEligibility,
  type HeroVideoVariant,
} from "@/components/home/heroMedia";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeVariant, setActiveVariant] = useState<HeroVideoVariant | null>(null);
  const [videoVisible, setVideoVisible] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.removeItem("ab_session_id");
      window.localStorage.removeItem("ab_test_events_generic");
      window.localStorage.removeItem("ab_variant_heroVideo");
    } catch {
      // Ignore storage access failures.
    }
  }, []);

  useEffect(() => {
    const syncEligibility = () => {
      if (!isDesktopVideoEligible()) {
        setActiveVariant(null);
        setVideoVisible(false);
        setPlaybackFailed(false);
        setAutoplayBlocked(false);
        return;
      }

      const variant = getSessionHeroVideoVariant();
      setActiveVariant(variant);
      setPausedByUser(getHeroPlaybackPausedByUser());
      if (!hasTrackedHeroVideoView()) {
        markHeroVideoViewTracked();
      }
    };

    syncEligibility();
    return subscribeHeroEligibility(syncEligibility);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeVariant || playbackFailed) {
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    if (pausedByUser) {
      video.pause();
      return;
    }

    const playAttempt = video.play();
    if (playAttempt) {
      playAttempt.catch(() => {
        setVideoVisible(false);
        setAutoplayBlocked(true);
      });
    }
  }, [activeVariant, pausedByUser, playbackFailed]);

  const handlePlaybackToggle = () => {
    const shouldResume = pausedByUser || autoplayBlocked;
    setHeroPlaybackPausedByUser(!shouldResume);
    setPausedByUser(!shouldResume);
    if (shouldResume) {
      setAutoplayBlocked(false);
      const video = videoRef.current;
      if (video) {
        const playAttempt = video.play();
        if (playAttempt) {
          playAttempt.catch(() => {
            setVideoVisible(false);
            setAutoplayBlocked(true);
          });
        }
      }
    }
  };

  const activeVideo = activeVariant ? HERO_VIDEOS[activeVariant] : null;
  const showPlaybackControl = Boolean(activeVideo) && !playbackFailed;

  return (
    <div className="relative z-10 flex min-h-[100dvh] w-full flex-col overflow-hidden">
      {/* Poster, optional desktop video, and existing overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source
            media="(max-width: 1023px)"
            srcSet={HERO_POSTERS.mobile.src}
            type={HERO_POSTERS.mobile.type}
            width={HERO_POSTERS.mobile.width}
            height={HERO_POSTERS.mobile.height}
          />
          <img
            src={HERO_POSTERS.desktop.src}
            alt=""
            width={HERO_POSTERS.desktop.width}
            height={HERO_POSTERS.desktop.height}
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>
        {activeVideo && !playbackFailed ? (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover ${videoVisible ? "opacity-100" : "opacity-0"}`}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onPlaying={() => {
              setAutoplayBlocked(false);
              setVideoVisible(true);
            }}
            onPause={() => {
              if (!videoVisible) {
                setVideoVisible(false);
              }
            }}
            onError={() => {
              setVideoVisible(false);
              setPlaybackFailed(true);
            }}
          >
            <source src={activeVideo.src} type={activeVideo.type} />
          </video>
        ) : null}
        <div className="absolute inset-0 bg-black/50 z-10"></div>
      </div>
      
      {/* Main Content Area - left-aligned, vertically centered */}
      <div
        className="relative z-20 mt-20 flex flex-1 items-end justify-start px-4 pb-8 sm:mt-24 sm:px-6 lg:pb-12 lg:px-12"
        data-static-reveal="true"
      >
        <div className="max-w-4xl w-full">
          {/* Headline */}
          <h1
            className="mb-6 text-3xl font-light leading-tight sm:mb-8 sm:text-4xl md:text-5xl md:leading-none lg:text-6xl xl:text-7xl"
            data-static-reveal="true"
          >
            <span className="block text-white mb-4">
              Social impact, made actionable.
            </span>
          </h1>
          
          {/* Paragraph */}
          <p
            className="lg:max-w-3xl text-white font-normal text-lg leading-relaxed"
            data-static-reveal="true"
          >
            Coompass is a social impact management platform. Companies use it to engage employees, run volunteering, collaborate with partners and report what was delivered. Nonprofits, universities, municipalities and foundations use the same operating structure.
          </p>
          <div className="mt-6 flex flex-wrap gap-3" data-static-reveal="true">
            <a
              href="https://cal.com/coompass/30min"
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="hero"
              data-cta-id="hero:book_demo"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
            >
              Book a demo
            </a>
            <Link
              to="/personas/companies"
              className="inline-flex items-center justify-center rounded-full border border-white/70 bg-black/25 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/40"
            >
              See company solutions
            </Link>
          </div>
        </div>
      </div>
      {showPlaybackControl ? (
        <div className="absolute bottom-4 right-4 z-20">
          <HeroPlaybackControl paused={pausedByUser || autoplayBlocked} onToggle={handlePlaybackToggle} />
        </div>
      ) : null}
    </div>
  );
}
