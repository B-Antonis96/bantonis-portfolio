'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Modal from 'react-bootstrap/Modal';

import ProjectImageCarousel from '@/components/project/ProjectImageCarousel';
import type { MediaItem, Project } from '@/data/portfolio';
import { pageContent } from '@/data/site';

///////////////////////////
//// PROJECT MEDIA TYPES ///
///////////////////////////

// Type ProjectMediaProps: Passes a project's media into the detail view.
type ProjectMediaProps = {
  project: Project;
};

///////////////////////////////
//// PROJECT MEDIA HELPERS ///
///////////////////////////////

// Method getMediaName: Chooses the best visible name for captions, labels, and iframe titles.
function getMediaName(mediaItem: MediaItem, fallback: string) {
  return mediaItem.caption ?? mediaItem.alt ?? fallback;
}

////////////////////////////////////
//// MEDIA LIGHTBOX COMPONENT ///
////////////////////////////////////

// Component MediaLightbox: Shows an image, video, or embed fullscreen inside a modal.
function MediaLightbox({
  mediaItem,
  media,
  fallbackAlt,
  onPreviousMedia,
  onNextMedia,
  onClose,
}: {
  mediaItem: MediaItem | null;
  media: MediaItem[];
  fallbackAlt: string;
  onPreviousMedia: () => void;
  onNextMedia: () => void;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaName = mediaItem ? getMediaName(mediaItem, fallbackAlt) : fallbackAlt;
  const showMediaControls = Boolean(mediaItem) && media.length > 1;

  // Method stopVideo: Pauses active video playback and returns it to the first frame.
  function stopVideo() {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.pause();
    video.currentTime = 0;
  }

  // Method closeLightbox: Stops video playback before closing the fullscreen modal.
  function closeLightbox() {
    stopVideo();
    onClose();
  }

  return (
    <Modal
      show={Boolean(mediaItem)}
      onHide={closeLightbox}
      fullscreen
      centered
      className="media-lightbox-modal"
      aria-labelledby="media-lightbox-title"
    >
      <div className="media-lightbox-stage">
        <div className="media-lightbox-toolbar">
          <h2 id="media-lightbox-title" className="visually-hidden">
            {mediaName}
          </h2>
          <button
            type="button"
            className="media-lightbox-close"
            aria-label={pageContent.projectDetail.closeMediaLabel}
            onClick={closeLightbox}
          />
        </div>

        <div className="media-lightbox-content">
          {showMediaControls ? (
            <button
              type="button"
              className="media-lightbox-nav media-lightbox-nav-prev"
              aria-label={pageContent.projectDetail.previousMediaLabel}
              onClick={onPreviousMedia}
            >
              <span aria-hidden="true" />
            </button>
          ) : null}

          {mediaItem?.type === 'image' ? (
            <Image
              src={mediaItem.src}
              alt={mediaItem.alt ?? fallbackAlt}
              width={1600}
              height={1000}
              className="media-lightbox-image"
              priority
            />
          ) : null}

          {mediaItem?.type === 'video' ? (
            <video ref={videoRef} className="media-lightbox-video" controls autoPlay>
              <source src={mediaItem.src} />
            </video>
          ) : null}

          {mediaItem?.type === 'embed' ? (
            <div className="media-lightbox-embed">
              <iframe
                src={mediaItem.src}
                title={mediaName}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : null}

          {showMediaControls ? (
            <button
              type="button"
              className="media-lightbox-nav media-lightbox-nav-next"
              aria-label={pageContent.projectDetail.nextMediaLabel}
              onClick={onNextMedia}
            >
              <span aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {mediaItem?.caption ? (
          <p className="media-lightbox-caption mb-0">{mediaItem.caption}</p>
        ) : null}
      </div>
    </Modal>
  );
}

/////////////////////////////////
//// PROJECT MEDIA COMPONENT ///
/////////////////////////////////

// Component ProjectMedia: Shows project media as one direct preview or one carousel.
export default function ProjectMedia({ project }: ProjectMediaProps) {
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);
  const media = project.media ?? [];

  // Block emptyMedia: Hides the full media section when there is nothing to show.
  if (media.length === 0) {
    return null;
  }

  // Method openAdjacentMedia: Moves fullscreen navigation through the full media set.
  function openAdjacentMedia(direction: -1 | 1) {
    if (!activeMedia || media.length < 2) {
      return;
    }

    const currentIndex = media.findIndex((mediaItem) => mediaItem.src === activeMedia.src);
    const normalizedIndex = currentIndex >= 0 ? currentIndex : 0;
    const nextIndex = (normalizedIndex + direction + media.length) % media.length;

    setActiveMedia(media[nextIndex]);
  }

  return (
    <section className="project-detail-media-section">
      <h2 className="portfolio-panel-title panel-title project-detail-media-title">
        {pageContent.projectDetail.sectionLabels.media}
      </h2>
      <ProjectImageCarousel
        media={media}
        fallbackAlt={project.title}
        openMediaLabel={pageContent.projectDetail.openMediaLabel}
        onOpenMedia={setActiveMedia}
      />

      <MediaLightbox
        mediaItem={activeMedia}
        media={media}
        fallbackAlt={project.title}
        onPreviousMedia={() => openAdjacentMedia(-1)}
        onNextMedia={() => openAdjacentMedia(1)}
        onClose={() => setActiveMedia(null)}
      />
    </section>
  );
}
