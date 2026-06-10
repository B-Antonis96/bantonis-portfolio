'use client';

import Image from 'next/image';
import Carousel from 'react-bootstrap/Carousel';

import type { MediaItem } from '@/data/portfolio';

////////////////////////////////////
//// PROJECT IMAGE CAROUSEL TYPES ///
////////////////////////////////////

// Type ProjectImageCarouselProps: Describes project media and optional fullscreen open action.
type ProjectImageCarouselProps = {
  media: MediaItem[];
  fallbackAlt: string;
  openMediaLabel?: string;
  onOpenMedia?: (mediaItem: MediaItem) => void;
};

////////////////////////////////////////
//// PROJECT IMAGE CAROUSEL COMPONENT ///
////////////////////////////////////////

// Method getMediaName: Chooses the best visible name for captions, labels, and iframe titles.
function getMediaName(mediaItem: MediaItem, fallback: string) {
  return mediaItem.caption ?? mediaItem.alt ?? fallback;
}

// Component ProjectImageCarousel: Shows one media preview directly or multiple items in a carousel.
export default function ProjectImageCarousel({
  media,
  fallbackAlt,
  openMediaLabel = 'Open media fullscreen',
  onOpenMedia,
}: ProjectImageCarouselProps) {
  // Block emptyCarousel: Renders nothing when a project has no media.
  if (media.length === 0) {
    return null;
  }

  // Method renderMediaFigure: Keeps every media type in the same preview/caption shell.
  function renderMediaFigure(mediaItem: MediaItem) {
    const mediaName = getMediaName(mediaItem, fallbackAlt);
    const triggerClasses = [
      'project-image-carousel-trigger',
      mediaItem.type === 'video' ? 'media-video-preview' : '',
      mediaItem.type === 'embed' ? 'media-embed-preview' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <figure className="project-image-carousel-figure">
        <button
          type="button"
          className={triggerClasses}
          aria-label={`${openMediaLabel}: ${mediaName}`}
          onClick={() => onOpenMedia?.(mediaItem)}
        >
          {mediaItem.type === 'image' ? (
            <Image
              src={mediaItem.src}
              alt={mediaItem.alt ?? fallbackAlt}
              width={960}
              height={560}
              className="project-image-carousel-img"
              loading="eager"
            />
          ) : null}

          {mediaItem.type === 'video' ? (
            <>
              <video className="media-video" muted playsInline preload="metadata">
                <source src={mediaItem.src} />
              </video>
              <span className="media-video-play-indicator" aria-hidden="true" />
            </>
          ) : null}

          {mediaItem.type === 'embed' ? (
            <span className="media-embed-preview-title">{mediaName}</span>
          ) : null}

          <span className="media-open-indicator" aria-hidden="true" />
        </button>
        {mediaItem.caption ? (
          <figcaption className="media-caption p-3">{mediaItem.caption}</figcaption>
        ) : null}
      </figure>
    );
  }

  if (media.length === 1) {
    return (
      <div className="project-image-carousel glass">
        {renderMediaFigure(media[0])}
      </div>
    );
  }

  return (
    <Carousel
      className="project-image-carousel glass"
      controls
      indicators
      interval={null}
      keyboard
      slide
      touch
    >
      {media.map((mediaItem) => (
        <Carousel.Item key={mediaItem.src}>
          {renderMediaFigure(mediaItem)}
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
