import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { trackABTestEvent } from "@/utils/abTesting";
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
        trackABTestEvent("heroVideo", variant, "view");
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

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        staggerChildren: 0.3
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const headlineVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: "easeOut"
      }
    }
  };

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
      <motion.div 
        className="relative z-20 mt-20 flex flex-1 items-end justify-start px-4 pb-8 sm:mt-24 sm:px-6 lg:pb-12 lg:px-12"
        data-static-reveal="true"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-4xl w-full">
          {/* Headline */}
          <motion.h1 
            className="mb-6 text-3xl font-light leading-tight sm:mb-8 sm:text-4xl md:text-5xl md:leading-none lg:text-6xl xl:text-7xl"
            data-static-reveal="true"
            variants={headlineVariants}
          >
            <motion.span 
              className="block text-white mb-4"
              data-static-reveal="true"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            >
              Your Company’s Impact, Finally Connected. Fully Structured.
            </motion.span>
          </motion.h1>
          
          {/* Paragraph */}
          <motion.p 
            className="lg:max-w-3xl text-white font-normal text-lg leading-relaxed"
            data-static-reveal="true"
            variants={textVariants}
          >
            Connect your company with the social economy, mobilize your people, track every initiative, and report your impact with the same rigor you apply to financial performance.
          </motion.p>
          <motion.div
            className="mt-6 flex flex-wrap gap-3"
            data-static-reveal="true"
            variants={textVariants}
          >
            <a
              href="https://cal.com/coompass/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/70 bg-black/25 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/40"
            >
              Schedule Demo
            </a>
            <a
              href="https://cal.com/coompass/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
            >
              Custom Solution
            </a>
          </motion.div>
        </div>
      </motion.div>
      {showPlaybackControl ? (
        <div className="absolute bottom-4 right-4 z-20">
          <HeroPlaybackControl paused={pausedByUser || autoplayBlocked} onToggle={handlePlaybackToggle} />
        </div>
      ) : null}
    </div>
  );
}
