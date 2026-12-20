export interface GalleryPhotoMeta {
    caption: string;
    framed?: boolean;
}

const PHOTO_META: Record<string, GalleryPhotoMeta> = {
    '/img/photos/11.jpg': {
        caption: 'Suicide Prevention Pledge — Be Kind, Listen, Support, Choose Help',
        framed: true,
    },
    '/img/photos/12.jpg': {
        caption: 'Ethics for AI – Technology with Human Values',
        framed: true,
    },
    '/img/photos/13.jpg': {
        caption: 'Industrial Visit — INFLIBNET Centre',
        framed: true,
    },
    '/img/photos/14.jpg': {
        caption: "AIML Boys' Box Cricket Tournament (26 Sept 2026)",
        framed: true,
    },
    '/img/photos/15.jpg': {
        caption: 'GUJCOST Sponsored Three-Day Workshop on Web 3.0 & Blockchain',
        framed: true,
    },
    '/img/photos/16.jpg': {
        caption: 'C-Conquest Programming & Coding Event',
        framed: true,
    },
    '/img/photos/17.jpg': {
        caption: 'AI For All — Department Project Showcase',
        framed: true,
    },
    '/img/photos/18.jpg': {
        caption: 'AI Camp — Community AI Literacy Outreach',
        framed: true,
    },
    '/img/photos/19.jpg': {
        caption: 'Educational Visit to Sardar Patel Memorial, Karamsad',
        framed: true,
    },
    '/img/photos/20.jpg': {
        caption: 'Industrial Visit — Amul Chocolate Factory',
        framed: true,
    },
};

export function getPhotoMeta(src: string): GalleryPhotoMeta | undefined {
    return PHOTO_META[src];
}

function getPhotoNumber(src: string): number {
    const file = src.split('/').pop() ?? '';
    return parseInt(file, 10) || 0;
}

/**
 * Orders gallery photos so newest department event highlights (11+) appear first,
 * followed by earlier campus & lab photos.
 */
export function orderGalleryPhotos(images: string[]): string[] {
    const recent = images.filter(img => getPhotoNumber(img) >= 11);
    const earlier = images.filter(img => getPhotoNumber(img) < 11);
    return [...recent, ...earlier];
}

/**
 * Orders hero slides so the primary laboratory photo (2.jpeg / 2.jpg) is always first,
 * followed by the newest department highlights (11+), then remaining campus photos.
 */
export function orderHeroSlides(images: string[]): string[] {
    const labPhoto = images.find(img => img.includes('2.jpeg') || img.includes('2.jpg'));
    const rest = images.filter(img => img !== labPhoto);
    const recent = rest.filter(img => getPhotoNumber(img) >= 11);
    const earlier = rest.filter(img => getPhotoNumber(img) < 11);
    return labPhoto ? [labPhoto, ...recent, ...earlier] : [...recent, ...earlier];
}
