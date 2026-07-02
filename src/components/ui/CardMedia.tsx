import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import { useInView } from 'framer-motion';
import type { Project } from '../../data/content';
import { useIsTouch } from '../../hooks/useIsTouch';

export interface CardMediaHandle {
  play: () => void;
  reset: () => void;
}

interface CardMediaProps {
  project: Project;
}

/**
 * Variant-B media slot: shows a looping preview video when the project has one
 * (poster = the still image), otherwise the image, otherwise a placeholder.
 *
 * Playback: parent calls play()/reset() on hover for pointer devices. On touch
 * devices there's no hover, so the clip auto-plays while scrolled into view.
 * The ref API lets the ProjectCard drive hover without prop churn.
 */
const CardMedia = forwardRef<CardMediaHandle, CardMediaProps>(
  ({ project }, ref) => {
    const isTouch = useIsTouch();
    const videoRef = useRef<HTMLVideoElement>(null);
    const wrapRef = useRef<HTMLDivElement>(null);
    const inView = useInView(wrapRef, { margin: '0px 0px -15% 0px' });

    const play = () => {
      const v = videoRef.current;
      if (v) void v.play().catch(() => {});
    };
    const reset = () => {
      const v = videoRef.current;
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    };

    useImperativeHandle(ref, () => ({ play, reset }));

    // Touch devices: play while in view, pause when out.
    useEffect(() => {
      if (!isTouch || !project.video) return;
      if (inView) play();
      else reset();
    }, [isTouch, inView, project.video]);

    return (
      <div
        ref={wrapRef}
        className="scan-frame relative mb-4 aspect-video w-full overflow-hidden rounded bg-bg-elevated"
      >
        <span className="scan-corner" aria-hidden />

        {project.video ? (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            poster={project.image || undefined}
            className="h-full w-full object-cover"
          >
            {project.videoWebm && (
              <source src={project.videoWebm} type="video/webm" />
            )}
            <source src={project.video} type="video/mp4" />
          </video>
        ) : project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          // ILLUSTRATION/IMAGE: 16:9 mockup thumbnail slot for this design.
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-mono text-[0.7rem] text-text-muted">
              [ preview — to be placed ]
            </span>
          </div>
        )}
      </div>
    );
  },
);

CardMedia.displayName = 'CardMedia';

export default CardMedia;
