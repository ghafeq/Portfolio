"use client";

import { useEffect, useRef } from "react";
import { useOnScreenPlayback } from "../case-study/use-on-screen-playback";

/** A band of the screen to fill the banner with, as fractions of the screen's
    height. A bottom of 1 runs on to the phone's lower edge, bezel and all. */
export interface TileVideoFrame {
  top: number;
  bottom: number;
}

/** Where the camera is at one moment: on a band of the screen, or on the
    whole phone (null). Between two shots it eases from one to the next. */
export interface TileVideoShot {
  /** Seconds into the recording. */
  at: number;
  frame: TileVideoFrame | null;
}

export interface TileVideoProps {
  /** A portrait phone recording, H.264 MP4. */
  src: string;
  /** Its opening frame, shown until it plays. */
  poster: string;
  /** Where a reader with reduced motion is left, in seconds, when the opening
      frame would say little on its own. */
  stillAt?: number;
  /** The banner's lower edge cuts the phone off, so the camera pushes in on
      what the recording is showing. In time order. */
  shots?: TileVideoShot[];
}

// A short band would otherwise blow the phone up past recognition.
const MAX_SCALE = 2;
// Kept clear above and below a band, as a share of the banner's height.
const MARGIN = 0.06;

const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);

/** The two frames either side of time t, and how far from one to the other
    (0 to 1, eased). Holds the first shot before it and the last after it. */
function shotAt(t: number, shots: TileVideoShot[]) {
  const next = shots.findIndex(({ at }) => at > t);

  if (next === 0) {
    return { from: shots[0].frame, to: shots[0].frame, p: 0 };
  }

  if (next === -1) {
    const last = shots[shots.length - 1].frame;
    return { from: last, to: last, p: 0 };
  }

  const before = shots[next - 1];
  const after = shots[next];
  return {
    from: before.frame,
    to: after.frame,
    p: easeInOut((t - before.at) / (after.at - before.at)),
  };
}

/**
 * A phone recording standing in a tile banner: one upright screen in a dark
 * bezel, dropping past the banner's lower edge like the fanned mockups. Loops
 * muted while on screen. The tile is a link, so with reduced motion it gets a
 * still rather than controls, and no zoom.
 */
export function TileVideo({ src, poster, stillAt, shots }: TileVideoProps) {
  const { reduceMotion, videoRef } = useOnScreenPlayback();
  const phoneRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduceMotion && stillAt != null && videoRef.current) {
      videoRef.current.currentTime = stillAt;
    }
  }, [reduceMotion, stillAt, videoRef]);

  useEffect(() => {
    const video = videoRef.current;
    const phone = phoneRef.current;

    if (!video || !phone || !shots?.length || reduceMotion) {
      return;
    }

    /** The scale and vertical shift that fill the banner with a band. Measured
        from layout, which the transform never changes, so it stays right at
        every tile width. */
    const fit = (frame: TileVideoFrame | null) => {
      if (!frame) {
        return { scale: 1, shift: 0 };
      }

      const height = (phone.offsetParent as HTMLElement).clientHeight;
      const top = video.offsetTop + frame.top * video.offsetHeight;
      const bottom =
        frame.bottom >= 1 ? phone.offsetHeight : video.offsetTop + frame.bottom * video.offsetHeight;
      const scale = Math.min(MAX_SCALE, (height * (1 - 2 * MARGIN)) / (bottom - top));
      // The phone scales from its top edge; centre the band in the banner.
      const shift = height / 2 - phone.offsetTop - (scale * (top + bottom)) / 2;
      return { scale, shift };
    };

    // Follows the video's own clock, so the camera stays on its subject
    // however playback stutters or loops.
    const apply = () => {
      const { from, to, p } = shotAt(video.currentTime, shots);

      if (!from && !to) {
        phone.style.removeProperty("transform");
        return;
      }

      const a = fit(from);
      const b = fit(to);
      const scale = a.scale + (b.scale - a.scale) * p;
      const shift = a.shift + (b.shift - a.shift) * p;
      phone.style.transform = `translateY(${shift}px) scale(${scale})`;
    };

    let frame = 0;
    const tick = () => {
      apply();
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      apply();
    };

    video.addEventListener("play", start);
    video.addEventListener("pause", stop);
    video.addEventListener("seeked", apply);

    if (!video.paused) {
      start();
    }

    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener("play", start);
      video.removeEventListener("pause", stop);
      video.removeEventListener("seeked", apply);
      phone.style.removeProperty("transform");
    };
  }, [reduceMotion, shots, videoRef]);

  return (
    <span className="tile-video">
      <span className="tile-video-phone" ref={phoneRef}>
        <video loop muted playsInline poster={poster} preload="metadata" ref={videoRef}>
          <source src={src} type="video/mp4" />
        </video>
      </span>
    </span>
  );
}
