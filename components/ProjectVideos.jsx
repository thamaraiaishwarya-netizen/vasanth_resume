import { useCallback, useEffect, useRef, useState } from 'react';
import { FiAlertCircle, FiFilm, FiMaximize, FiPlay, FiX } from 'react-icons/fi';
import { projectVideos } from '../data/projectVideos';
import { useReveal } from '../hooks/useReveal';
import './ProjectVideos.css';

function VideoThumbnail({ video, onThumbStatus }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);

  if (imageFailed && previewFailed) {
    return (
      <div className="video-card__fallback" aria-label={`Thumbnail placeholder for ${video.title}`}>
        <div className="video-card__fallback-grid" aria-hidden="true" />
        <span className="video-card__fallback-icon" aria-hidden="true">
          <FiFilm />
        </span>
        <span className="video-card__fallback-code">{video.code}</span>
        <span className="video-card__fallback-hint">
          Add thumbnail: <code>{video.thumbnailUrl}</code>
        </span>
      </div>
    );
  }

  if (imageFailed) {
    return (
      <video
        src={`${video.videoUrl}#t=0.5`}
        className="video-card__thumb-img video-card__thumb-video"
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onError={() => setPreviewFailed(true)}
      />
    );
  }

  return (
    <img
      src={video.thumbnailUrl}
      alt={`Thumbnail preview for ${video.title}`}
      className="video-card__thumb-img"
      loading="lazy"
      decoding="async"
      onLoad={() => onThumbStatus?.(video.id, true)}
      onError={() => {
        setImageFailed(true);
        onThumbStatus?.(video.id, false);
      }}
    />
  );
}

export default function ProjectVideos() {
  const [sectionRef, isVisible] = useReveal();
  const [activeVideo, setActiveVideo] = useState(null);
  const [videoError, setVideoError] = useState(false);
  const [thumbStatus, setThumbStatus] = useState({});
  const videoRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const handleThumbStatus = useCallback((videoId, ok) => {
    setThumbStatus((prev) => (prev[videoId] === ok ? prev : { ...prev, [videoId]: ok }));
  }, []);

  const openModal = (video, triggerEl) => {
    lastTriggerRef.current = triggerEl || null;
    setVideoError(false);
    setActiveVideo(video);
  };

  const closeModal = useCallback(() => {
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setActiveVideo(null);
    setVideoError(false);
    if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
      lastTriggerRef.current.focus();
    }
  }, []);

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (el.webkitEnterFullscreen) {
      el.webkitEnterFullscreen();
    }
  };

  useEffect(() => {
    if (!activeVideo) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeVideo, closeModal]);

  return (
    <section id="project-videos" className="section project-videos">
      <div className="project-videos__bg" aria-hidden="true" />

      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="section-header">
         
          <h2 className="section-title section-title--light">Engineering Projects in Action</h2>
          <p className="section-subtitle section-subtitle--light">
            Explore my engineering projects, design processes and technical demonstrations through videos.
          </p>
        </div>

        <div className="project-videos__grid">
          {projectVideos.map((video, idx) => (
            <article
              key={video.id}
              className="video-card"
              style={{ '--reveal-delay': `${idx * 90}ms` }}
            >
              <button
                type="button"
                className="video-card__media"
                onClick={(e) => openModal(video, e.currentTarget)}
                aria-label={`Play video: ${video.title}`}
              >
                <VideoThumbnail video={video} onThumbStatus={handleThumbStatus} />
                <span className="video-card__scrim" aria-hidden="true" />
                <span className="video-card__play" aria-hidden="true">
                  <FiPlay />
                </span>
                <span className="video-card__badge">{video.code}</span>
              </button>

              <div className="video-card__body">
                <h3 className="video-card__title">{video.title}</h3>
                <p className="video-card__desc">{video.description}</p>

                <div className="video-card__tools" aria-label="Software and tools used">
                  {video.software.map((tool) => (
                    <span key={tool} className="video-card__tool">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="video-card__footer">
                  <button
                    type="button"
                    className="btn btn--primary video-card__watch-btn"
                    onClick={(e) => openModal(video, e.currentTarget)}
                  >
                    <FiPlay aria-hidden="true" />
                    <span>Watch Project</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Video Modal */}
      {activeVideo && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onClick={closeModal}
        >
          <div className="video-modal__dialog" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal__header">
              <div className="video-modal__heading">
                <span className="video-modal__code">{activeVideo.code}</span>
                <h3 id="video-modal-title">{activeVideo.title}</h3>
              </div>

              <div className="video-modal__actions">
                {!videoError && (
                  <button
                    type="button"
                    className="video-modal__icon-btn"
                    onClick={handleFullscreen}
                    aria-label="Open video in full screen"
                    title="Full screen"
                  >
                    <FiMaximize />
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="video-modal__icon-btn video-modal__close"
                  onClick={closeModal}
                  aria-label="Close video modal"
                  title="Close"
                >
                  <FiX />
                </button>
              </div>
            </div>

            <div className="video-modal__player-wrap">
              {videoError ? (
                <div className="video-modal__error" role="alert">
                  <FiAlertCircle aria-hidden="true" />
                  <h4>Video file could not be loaded</h4>
                  <p>
                    Place your MP4 file at <code>frontend/public{activeVideo.videoUrl}</code> (or update{' '}
                    <code>videoUrl</code> in <code>frontend/src/data/projectVideos.js</code> with an external MP4 link such as Cloudinary).
                  </p>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  key={activeVideo.videoUrl}
                  className="video-modal__video"
                  controls
                  playsInline
                  preload="metadata"
                  poster={thumbStatus[activeVideo.id] ? activeVideo.thumbnailUrl : undefined}
                  onError={() => setVideoError(true)}
                  aria-label={activeVideo.title}
                >
                  <source
                    src={activeVideo.videoUrl}
                    type="video/mp4"
                    onError={() => setVideoError(true)}
                  />
                  Your browser does not support HTML5 MP4 video playback.
                </video>
              )}
            </div>

            <div className="video-modal__meta">
              <p>{activeVideo.description}</p>
              <div className="video-modal__tools">
                {activeVideo.software.map((tool) => (
                  <span key={tool} className="video-card__tool">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
