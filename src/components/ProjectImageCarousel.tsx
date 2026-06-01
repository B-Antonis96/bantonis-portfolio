'use client';

import Image from 'next/image';
import Carousel from 'react-bootstrap/Carousel';

import type { MediaItem } from '@/data/portfolio';

type ProjectImageCarouselProps = {
  images: MediaItem[];
  fallbackAlt: string;
};

export default function ProjectImageCarousel({
  images,
  fallbackAlt,
}: ProjectImageCarouselProps) {
  if (images.length === 0) {
    return null;
  }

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
            <Image
              src={image.src}
              alt={image.alt ?? fallbackAlt}
              width={960}
              height={560}
              className="project-image-carousel-img"
            />
            {image.caption ? (
              <figcaption className="media-caption p-3">{image.caption}</figcaption>
            ) : null}
          </figure>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
