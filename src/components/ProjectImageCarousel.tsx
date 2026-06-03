'use client';

import Image from 'next/image';
import Carousel from 'react-bootstrap/Carousel';

import type { MediaItem } from '@/data/portfolio';

////////////////////////////////////
//// PROJECT IMAGE CAROUSEL TYPES ///
////////////////////////////////////

// Type ProjectImageCarouselProps: Describes the images and optional fullscreen open action.
type ProjectImageCarouselProps = {
  images: MediaItem[];
  fallbackAlt: string;
  openMediaLabel?: string;
  onOpenImage?: (image: MediaItem) => void;
};

////////////////////////////////////////
//// PROJECT IMAGE CAROUSEL COMPONENT ///
////////////////////////////////////////

// Component ProjectImageCarousel: Shows project images as a carousel and media trigger.
export default function ProjectImageCarousel({
  images,
  fallbackAlt,
  openMediaLabel = 'Open media fullscreen',
  onOpenImage,
}: ProjectImageCarouselProps) {
  // Block emptyCarousel: Renders nothing when a project has no images.
  if (images.length === 0) {
    return null;
  }

  // Block carouselControls: Enables navigation only when multiple images are available.
  const hasMultipleImages = images.length > 1;

  return (
    <Carousel
      className="project-image-carousel glass"
      controls={hasMultipleImages}
      indicators={hasMultipleImages}
      interval={null}
      keyboard={hasMultipleImages}
      slide={hasMultipleImages}
      touch={hasMultipleImages}
    >
      {images.map((image) => (
        <Carousel.Item key={image.src}>
          <figure className="project-image-carousel-figure">
            <button
              type="button"
              className="project-image-carousel-trigger"
              aria-label={`${openMediaLabel}: ${image.caption ?? image.alt ?? fallbackAlt}`}
              onClick={() => onOpenImage?.(image)}
            >
              <Image
                src={image.src}
                alt={image.alt ?? fallbackAlt}
                width={960}
                height={560}
                className="project-image-carousel-img"
              />
              <span className="media-open-indicator" aria-hidden="true" />
            </button>
            {image.caption ? (
              <figcaption className="media-caption p-3">{image.caption}</figcaption>
            ) : null}
          </figure>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
