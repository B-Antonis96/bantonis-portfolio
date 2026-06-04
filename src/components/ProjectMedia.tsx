'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Modal from 'react-bootstrap/Modal';

import ProjectImageCarousel from '@/components/ProjectImageCarousel';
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
  imageMedia,
  fallbackAlt,
  onPreviousImage,
  onNextImage,
  onClose,
}: {
  mediaItem: MediaItem | null;
  imageMedia: MediaItem[];
  fallbackAlt: string;
  onPreviousImage: () => void;
  onNextImage: () => void;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaName = mediaItem ? getMediaName(mediaItem, fallbackAlt) : fallbackAlt;
  const isVideo = mediaItem?.type === 'video';
  const showImageControls = mediaItem?.type === 'image' && imageMedia.length > 1;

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
          {isVideo ? (
            <button
              type="button"
              className="media-lightbox-stop"
              aria-label={pageContent.projectDetail.stopMediaLabel}
              onClick={stopVideo}
            >
              {pageContent.projectDetail.stopMediaLabel}
            </button>
          ) : null}
          <button
            type="button"
            className="media-lightbox-close"
            aria-label={pageContent.projectDetail.closeMediaLabel}
            onClick={closeLightbox}
          />
        </div>

        <div className="media-lightbox-content">
          {showImageControls ? (
            <button
              type="button"
              className="media-lightbox-nav media-lightbox-nav-prev"
              aria-label={pageContent.projectDetail.previousMediaLabel}
              onClick={onPreviousImage}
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

          {showImageControls ? (
            <button
              type="button"
              className="media-lightbox-nav media-lightbox-nav-next"
              aria-label={pageContent.projectDetail.nextMediaLabel}
              onClick={onNextImage}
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

// Component ProjectMedia: Splits project media into an image carousel and other media cards.
export default function ProjectMedia({ project }: ProjectMediaProps) {
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);
  const media = project.media ?? [];

  // Block mediaGroups: Keeps images in the carousel and other media in a separate grid.
  const imageMedia = media.filter((mediaItem) => mediaItem.type === 'image');
  const otherMedia = media.filter((mediaItem) => mediaItem.type !== 'image');

  // Block emptyMedia: Hides the full media section when there is nothing to show.
  if (media.length === 0) {
    return null;
  }

  // Method openAdjacentImage: Moves fullscreen image navigation through the carousel image set.
  function openAdjacentImage(direction: -1 | 1) {
    if (!activeMedia || activeMedia.type !== 'image' || imageMedia.length < 2) {
      return;
    }

    const currentIndex = imageMedia.findIndex((mediaItem) => mediaItem.src === activeMedia.src);
    const normalizedIndex = currentIndex >= 0 ? currentIndex : 0;
    const nextIndex = (normalizedIndex + direction + imageMedia.length) % imageMedia.length;

    setActiveMedia(imageMedia[nextIndex]);
  }

  return (
    <section className="project-detail-media-section">
      <h2 className="portfolio-panel-title panel-title project-detail-media-title">
        {pageContent.projectDetail.sectionLabels.media}
      </h2>
      <ProjectImageCarousel
        images={imageMedia}
        fallbackAlt={project.title}
        openMediaLabel={pageContent.projectDetail.openMediaLabel}
        onOpenImage={setActiveMedia}
      />

      {otherMedia.length > 0 ? (
        <div className="media-grid">
          {otherMedia.map((mediaItem) => {
            const mediaName = getMediaName(mediaItem, project.title);

            if (mediaItem.type === 'video') {
              return (
                <figure key={mediaItem.src} className="media-card glass">
                  <button
                    type="button"
                    className="media-card-trigger"
                    aria-label={`${pageContent.projectDetail.openMediaLabel}: ${mediaName}`}
                    onClick={() => setActiveMedia(mediaItem)}
                  >
                    <video className="media-video" muted playsInline preload="metadata">
                      <source src={mediaItem.src} />
                    </video>
                    <span className="media-open-indicator" aria-hidden="true" />
                  </button>
                  {mediaItem.caption ? (
                    <figcaption className="media-caption p-3">{mediaItem.caption}</figcaption>
                  ) : null}
                </figure>
              );
            }

            return (
              <figure key={mediaItem.src} className="media-card glass">
                <button
                  type="button"
                  className="media-card-trigger media-embed-preview"
                  aria-label={`${pageContent.projectDetail.openMediaLabel}: ${mediaName}`}
                  onClick={() => setActiveMedia(mediaItem)}
                >
                  <span className="media-embed-preview-title">{mediaName}</span>
                  <span className="media-open-indicator" aria-hidden="true" />
                </button>
                {mediaItem.caption ? (
                  <figcaption className="media-caption p-3">{mediaItem.caption}</figcaption>
                ) : null}
              </figure>
            );
          })}
        </div>
      ) : null}

      <MediaLightbox
        mediaItem={activeMedia}
        imageMedia={imageMedia}
        fallbackAlt={project.title}
        onPreviousImage={() => openAdjacentImage(-1)}
        onNextImage={() => openAdjacentImage(1)}
        onClose={() => setActiveMedia(null)}
      />
    </section>
  );
}
