'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import GalleryBackground from '@/components/GalleryBackground';
import { getPhotoMeta, orderGalleryPhotos } from '@/lib/galleryPhotos';

interface GalleryProps {
    images: string[];
}

export default function Gallery({ images }: GalleryProps) {
    const allPhotos = useMemo(() => orderGalleryPhotos(images || []), [images]);
    const [showAll, setShowAll] = useState(false);
    const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);

    const visible = showAll ? allPhotos : allPhotos.slice(0, 6);

    useEffect(() => {
        setMounted(true);
    }, []);

    const closeLightbox = useCallback(() => setLightboxIdx(null), []);
    const prevPhoto = useCallback(() => {
        setLightboxIdx(idx => (idx === null ? null : (idx - 1 + allPhotos.length) % allPhotos.length));
    }, [allPhotos.length]);
    const nextPhoto = useCallback(() => {
        setLightboxIdx(idx => (idx === null ? null : (idx + 1) % allPhotos.length));
    }, [allPhotos.length]);

    useEffect(() => {
        if (lightboxIdx === null) {
            document.body.style.overflow = '';
            return;
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowLeft') prevPhoto();
            else if (e.key === 'ArrowRight') nextPhoto();
        };
        window.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [lightboxIdx, closeLightbox, prevPhoto, nextPhoto]);

    const activeSrc = lightboxIdx !== null ? allPhotos[lightboxIdx] : null;
    const activeMeta = activeSrc ? getPhotoMeta(activeSrc) : undefined;

    return (
        <section
            id="portfolio"
            className="wow fadeInUp"
            style={{
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 45%, #F0F6FF 100%)',
                borderTop: '1px solid rgba(226, 232, 240, 0.8)',
                borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
                padding: '90px 0',
            }}
        >
            <GalleryBackground />
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                    <span className="ref-badge"><i className="fa fa-image" />Department Life</span>
                </div>
                <h2 className="ref-heading" style={{ textAlign: 'center', margin: '0 auto' }}>
                    Department <span className="grad-violet">Gallery</span>
                </h2>
                <div className="about-title-accent-bar" style={{ marginBottom: '48px' }} />

                <div className="row" style={{ margin: '0 -10px' }}>
                    {visible.map((src, i) => {
                        const meta = getPhotoMeta(src);
                        return (
                            <div key={src} className="col-lg-4 col-md-6" style={{ padding: '10px' }}>
                                <button
                                    type="button"
                                    onClick={() => setLightboxIdx(i)}
                                    className="dept-gallery-card"
                                    aria-label={meta?.caption || `Open gallery photo ${i + 1}`}
                                >
                                    {meta?.framed ? (
                                        <>
                                            <img
                                                src={src}
                                                alt=""
                                                aria-hidden="true"
                                                className="dept-gallery-backdrop"
                                            />
                                            <img
                                                src={src}
                                                alt={meta.caption}
                                                loading="lazy"
                                                className="dept-gallery-img dept-gallery-img-framed"
                                            />
                                        </>
                                    ) : (
                                        <img
                                            src={src}
                                            alt={meta?.caption || `Department Gallery ${i + 1}`}
                                            loading="lazy"
                                            className="dept-gallery-img dept-gallery-img-cover"
                                        />
                                    )}

                                    <div className="dept-gallery-overlay">
                                        <div className="dept-gallery-zoom">
                                            <i className="fa fa-search-plus" />
                                        </div>
                                        {meta?.caption && (
                                            <div className="dept-gallery-caption">
                                                {meta.caption}
                                            </div>
                                        )}
                                    </div>
                                </button>
                            </div>
                        );
                    })}
                </div>

                {allPhotos.length > 6 && (
                    <div style={{ textAlign: 'center', marginTop: '36px' }}>
                        <button
                            type="button"
                            onClick={() => setShowAll(p => !p)}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                background: showAll ? 'transparent' : 'linear-gradient(135deg, #0c2e8a, #2563eb)',
                                color: showAll ? '#0c2e8a' : '#ffffff',
                                border: showAll ? '1.5px solid rgba(12, 46, 138, 0.25)' : 'none',
                                padding: '12px 32px',
                                borderRadius: '9999px',
                                fontWeight: 700,
                                fontSize: '14px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: showAll ? 'none' : '0 4px 20px rgba(12, 46, 138, 0.25)',
                            }}
                        >
                            {showAll ? (
                                <><i className="fa fa-chevron-up" /> Show Less</>
                            ) : (
                                <><i className="fa fa-th" /> More Photos ({allPhotos.length - 6})</>
                            )}
                        </button>
                    </div>
                )}
            </div>

            <style jsx>{`
                .dept-gallery-card {
                    position: relative;
                    display: block;
                    width: 100%;
                    height: 250px;
                    padding: 0;
                    border-radius: 16px;
                    overflow: hidden;
                    background: #0f172a;
                    border: 1px solid rgba(15, 23, 42, 0.08);
                    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
                    cursor: pointer;
                    text-align: left;
                    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                                box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                                border-color 0.35s ease;
                    outline: none;
                }
                .dept-gallery-card:hover {
                    transform: translateY(-4px);
                    border-color: rgba(109, 40, 217, 0.3);
                    box-shadow: 0 18px 42px rgba(15, 23, 42, 0.14);
                }
                .dept-gallery-backdrop {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    filter: blur(18px) brightness(0.45) saturate(1.15);
                    transform: scale(1.12);
                    pointer-events: none;
                }
                .dept-gallery-img {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    height: 100%;
                    display: block;
                    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .dept-gallery-img-cover {
                    object-fit: cover;
                }
                .dept-gallery-img-framed {
                    object-fit: contain;
                    padding: 10px;
                    filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.45));
                }
                .dept-gallery-card:hover .dept-gallery-img {
                    transform: scale(1.04);
                }
                .dept-gallery-overlay {
                    position: absolute;
                    inset: 0;
                    z-index: 2;
                    background: linear-gradient(180deg, rgba(15, 23, 42, 0.08) 0%, rgba(15, 23, 42, 0.72) 100%);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 16px;
                }
                .dept-gallery-card:hover .dept-gallery-overlay,
                .dept-gallery-card:focus-visible .dept-gallery-overlay {
                    opacity: 1;
                }
                .dept-gallery-zoom {
                    width: 46px;
                    height: 46px;
                    border-radius: 50%;
                    background: rgba(109, 40, 217, 0.92);
                    border: 1.5px solid rgba(255, 255, 255, 0.45);
                    color: #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 16px;
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
                    transform: scale(0.9);
                    transition: transform 0.25s ease;
                }
                .dept-gallery-card:hover .dept-gallery-zoom {
                    transform: scale(1);
                }
                .dept-gallery-caption {
                    position: absolute;
                    bottom: 12px;
                    left: 12px;
                    right: 12px;
                    color: #f8fafc;
                    font-size: 12.5px;
                    font-weight: 600;
                    line-height: 1.35;
                    text-align: center;
                    background: rgba(15, 23, 42, 0.72);
                    backdrop-filter: blur(8px);
                    padding: 6px 12px;
                    border-radius: 10px;
                    border: 1px solid rgba(255, 255, 255, 0.14);
                }
            `}</style>

            {mounted && activeSrc && createPortal(
                <div
                    className="academic-modal-overlay"
                    onClick={e => { if (e.target === e.currentTarget) closeLightbox(); }}
                    role="dialog"
                    aria-modal="true"
                    style={{
                        padding: '20px',
                        background: 'rgba(2, 6, 23, 0.88)',
                        backdropFilter: 'blur(10px)',
                    }}
                >
                    <div
                        style={{
                            position: 'relative',
                            maxWidth: '920px',
                            width: '100%',
                            maxHeight: '92vh',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '14px',
                            animation: 'academicModalZoomIn 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                        }}
                    >
                        <button
                            type="button"
                            onClick={closeLightbox}
                            aria-label="Close"
                            style={{
                                position: 'absolute',
                                top: '-10px',
                                right: '-6px',
                                zIndex: 40,
                                width: '38px',
                                height: '38px',
                                borderRadius: '50%',
                                background: 'rgba(15, 23, 42, 0.9)',
                                border: '2px solid rgba(255, 255, 255, 0.85)',
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 6px 20px rgba(0,0,0,0.45)',
                            }}
                        >
                            <i className="fa fa-times" style={{ fontSize: '15px' }} />
                        </button>

                        <div
                            style={{
                                position: 'relative',
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: '#0b1120',
                                borderRadius: '18px',
                                padding: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.14)',
                                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
                            }}
                        >
                            <button
                                type="button"
                                onClick={prevPhoto}
                                aria-label="Previous photo"
                                style={{
                                    position: 'absolute',
                                    left: '14px',
                                    zIndex: 10,
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'rgba(15, 23, 42, 0.78)',
                                    border: '1px solid rgba(255, 255, 255, 0.3)',
                                    color: '#ffffff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                }}
                            >
                                <i className="fa fa-chevron-left" />
                            </button>

                            <img
                                src={activeSrc}
                                alt={activeMeta?.caption || `Department Gallery ${(lightboxIdx ?? 0) + 1}`}
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '76vh',
                                    width: 'auto',
                                    height: 'auto',
                                    objectFit: 'contain',
                                    borderRadius: '12px',
                                    display: 'block',
                                }}
                            />

                            <button
                                type="button"
                                onClick={nextPhoto}
                                aria-label="Next photo"
                                style={{
                                    position: 'absolute',
                                    right: '14px',
                                    zIndex: 10,
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'rgba(15, 23, 42, 0.78)',
                                    border: '1px solid rgba(255, 255, 255, 0.3)',
                                    color: '#ffffff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                }}
                            >
                                <i className="fa fa-chevron-right" />
                            </button>
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '16px',
                                width: '100%',
                                padding: '0 6px',
                                color: '#e2e8f0',
                                fontSize: '13.5px',
                            }}
                        >
                            <span style={{ fontWeight: 600 }}>
                                {activeMeta?.caption || 'Department of AI & ML — CSPIT, CHARUSAT'}
                            </span>
                            <span style={{ fontFamily: 'var(--font-m)', fontSize: '12px', color: '#94a3b8', whiteSpace: 'nowrap' }}>
                                {(lightboxIdx ?? 0) + 1} / {allPhotos.length}
                            </span>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
}
