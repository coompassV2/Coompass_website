import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  PRODUCT_DEMO_VIDEO_DURATION,
  PRODUCT_DEMO_VIDEO_POSTER,
  PRODUCT_DEMO_VIDEO_SRC,
} from "@/config/productDemo";

export const DEMO_VIDEO_SRC = PRODUCT_DEMO_VIDEO_SRC;
export const DEMO_VIDEO_POSTER = PRODUCT_DEMO_VIDEO_POSTER;
export const DEMO_VIDEO_DURATION = PRODUCT_DEMO_VIDEO_DURATION;

type DemoVideoModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  closeLabel: string;
};

export function DemoVideoModal({ open, onOpenChange, title, closeLabel }: DemoVideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const startPlayback = () => {
      void video.play().catch(() => undefined);
    };

    if (open) {
      if (video.readyState >= 2) startPlayback();
      else video.addEventListener("canplay", startPlayback, { once: true });
      return () => video.removeEventListener("canplay", startPlayback);
    }

    video.pause();
    video.currentTime = 0;
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[min(96vw,72rem)] max-w-none overflow-visible border-0 bg-transparent p-0 pt-10 shadow-none [&>button]:hidden">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div className="relative">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute -top-10 right-0 rounded-full p-2 text-white/90 transition hover:bg-white/10 hover:text-white"
            aria-label={closeLabel}
          >
            <X className="h-5 w-5" />
          </button>
          <video
            ref={videoRef}
            className="aspect-video w-full rounded-xl bg-black"
            src={DEMO_VIDEO_SRC}
            poster={DEMO_VIDEO_POSTER}
            controls
            autoPlay
            playsInline
            preload="auto"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
