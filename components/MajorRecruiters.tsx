'use client';

import React from 'react';
import SectionBackground from '@/components/SectionBackground';

interface RecruiterItem {
    name: string;
    src: string;
}

// Row 1: 12 companies â€” marquee left â†’ right
const row1Recruiters: RecruiterItem[] = [
    { name: 'TCS',                src: '/img/recruiters/client-1.png'  },
    { name: 'CREST Data Systems', src: '/img/recruiters/client-2.png'  },
    { name: 'Bacancy Technology', src: '/img/recruiters/client-3.png'  },
    { name: 'eInfochips',         src: '/img/recruiters/client-4.png'  },
    { name: 'Jeavio',             src: '/img/recruiters/client-5.png'  },
    { name: 'Meditab',            src: '/img/recruiters/client-6.png'  },
    { name: 'Infostretch',        src: '/img/recruiters/client-7.png'  },
    { name: 'TatvaSoft',          src: '/img/recruiters/client-8.png'  },
    { name: 'SOPHOS',             src: '/img/recruiters/client-9.png'  },
    { name: 'Thomson Reuters',    src: '/img/recruiters/client-10.png' },
    { name: 'L&T Infotech',       src: '/img/recruiters/client-11.png' },
    { name: 'Gateway',            src: '/img/recruiters/client-12.png' },
];

// Row 2: 11 companies â€” marquee right â†’ left
const row2Recruiters: RecruiterItem[] = [
    { name: 'Volansys',            src: '/img/recruiters/client-13.png' },
    { name: 'White Owl',           src: '/img/recruiters/client-14.png' },
    { name: 'SPEC India',          src: '/img/recruiters/client-15.png' },
    { name: 'Arastu',              src: '/img/recruiters/client-16.png' },
    { name: 'Cygnet Infotech',     src: '/img/recruiters/client-17.png' },
    { name: 'Indian Navy',         src: '/img/recruiters/client-18.png' },
    { name: 'INDUSA',              src: '/img/recruiters/client-19.png' },
    { name: 'Zeus Learning',       src: '/img/recruiters/client-20.png' },
    { name: 'Odysseus Solutions',  src: '/img/recruiters/client-21.png' },
    { name: 'Cybercom Creation',   src: '/img/recruiters/client-22.png' },
    { name: 'Surekha Technologies',src: '/img/recruiters/client-23.png' },
];

// Repeat 3x for seamless infinite scroll
const row1Items = [...row1Recruiters, ...row1Recruiters, ...row1Recruiters];
const row2Items = [...row2Recruiters, ...row2Recruiters, ...row2Recruiters];

export default function MajorRecruiters() {
    return (
        <section id="clients" className="wow fadeInUp recruiters-section">
            <SectionBackground />
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                    <span className="ref-badge">
                        <i className="fa fa-briefcase" />Placement Partners
                    </span>
                </div>
                <h2 className="ref-heading" style={{ textAlign: 'center', marginBottom: '12px' }}>
                    Major <span className="grad-cyan">Recruiters</span>
                </h2>
                <div className="recruiters-title-accent-bar" />
                <p style={{ textAlign: 'center', color: '#64748b', fontSize: '15px', maxWidth: '640px', margin: '0 auto 40px', lineHeight: 1.6 }}>
                    Top tech enterprises, unicorns, and Fortune 500 multinationals recruiting AI &amp; Machine Learning talent from CSPIT.
                </p>
            </div>

            {/* Marquee Wrapper with side gradient masks */}
            <div className="recruiters-marquee-container" style={{ position: 'relative', zIndex: 2 }}>
                {/* Row 1: Left â†’ Right */}
                <div className="recruiters-row-wrapper">
                    <div className="recruiters-track row-ltr">
                        {row1Items.map((company, index) => (
                            <div key={`r1-${index}`} className="recruiter-card" title={company.name} aria-label={company.name}>
                                <img
                                    src={company.src}
                                    alt={company.name}
                                    className="recruiter-logo-img"
                                    draggable={false}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Row 2: Right â†’ Left */}
                <div className="recruiters-row-wrapper" style={{ marginTop: '20px' }}>
                    <div className="recruiters-track row-rtl">
                        {row2Items.map((company, index) => (
                            <div key={`r2-${index}`} className="recruiter-card" title={company.name} aria-label={company.name}>
                                <img
                                    src={company.src}
                                    alt={company.name}
                                    className="recruiter-logo-img"
                                    draggable={false}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scoped CSS */}
            <style jsx>{`
                .recruiters-section {
                    position: relative;
                    padding: 85px 0 95px;
                    background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 45%, #F0F6FF 100%);
                    border-top: 1px solid rgba(226, 232, 240, 0.8);
                    border-bottom: 1px solid rgba(226, 232, 240, 0.8);
                    overflow: hidden;
                }

                .recruiters-title-accent-bar {
                    width: 52px;
                    height: 4px;
                    border-radius: 999px;
                    background: linear-gradient(90deg, #2563EB 0%, #60A5FA 100%);
                    margin: 14px auto 18px;
                    box-shadow: 0 0 10px rgba(37, 99, 235, 0.35);
                    display: block;
                }

                .recruiters-marquee-container {
                    width: 100%;
                    position: relative;
                    overflow: hidden;
                    -webkit-mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
                    mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
                    padding: 10px 0;
                }

                .recruiters-row-wrapper {
                    display: flex;
                    width: 100%;
                    overflow: hidden;
                }

                .recruiters-track {
                    display: flex;
                    gap: 20px;
                    width: max-content;
                    will-change: transform;
                }

                .recruiters-track:hover {
                    animation-play-state: paused;
                }

                .row-ltr {
                    animation: scrollLeftToRight 38s linear infinite;
                }

                .row-rtl {
                    animation: scrollRightToLeft 38s linear infinite;
                }

                @keyframes scrollLeftToRight {
                    0%   { transform: translateX(calc(-100% / 3)); }
                    100% { transform: translateX(0); }
                }

                @keyframes scrollRightToLeft {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(calc(-100% / 3)); }
                }

                .recruiter-card {
                    flex: 0 0 auto;
                    width: 215px;
                    height: 86px;
                    background: #ffffff;
                    border: 1px solid rgba(15, 23, 42, 0.08);
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 12px 20px;
                    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.02);
                    transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                                box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                                border-color 0.28s ease;
                    cursor: pointer;
                    user-select: none;
                }

                .recruiter-card:hover {
                    transform: translateY(-4px) scale(1.02);
                    box-shadow: 0 14px 30px -4px rgba(12, 46, 138, 0.12), 0 4px 10px rgba(0, 0, 0, 0.04);
                    border-color: rgba(12, 46, 138, 0.24);
                }

                .recruiter-logo-img {
                    max-width: 100%;
                    max-height: 54px;
                    width: auto;
                    height: auto;
                    object-fit: contain;
                    display: block;
                    pointer-events: none;
                }

                @media (max-width: 768px) {
                    .recruiters-section {
                        padding: 60px 0 70px;
                    }
                    .recruiter-card {
                        width: 175px;
                        height: 74px;
                        padding: 10px 14px;
                        border-radius: 12px;
                    }
                    .recruiter-logo-img {
                        max-height: 44px;
                    }
                    .row-ltr {
                        animation-duration: 28s;
                    }
                    .row-rtl {
                        animation-duration: 28s;
                    }
                }
            `}</style>
        </section>
    );
}
