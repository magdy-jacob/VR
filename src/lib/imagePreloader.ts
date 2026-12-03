import { HERO_IMAGES } from '@/data/vrData';

export const MAN_FRAME_COUNT = 120;
export const VR_FRAME_COUNT = 238;

export const getManFrameUrl = (frameOneBased: number): string =>
  `/sequences/man/ezgif-frame-${String(frameOneBased).padStart(3, '0')}.jpg`;

export const getVrFrameUrl = (frameOneBased: number): string =>
  `/sequences/vr/ezgif-frame-${String(frameOneBased).padStart(3, '0')}.jpg`;

export const preloadedImageCache = new Map<string, HTMLImageElement>();

export function buildAllAssetUrls(): string[] {
  const urls: string[] = [];

  for (let i = 1; i <= MAN_FRAME_COUNT; i++) {
    urls.push(getManFrameUrl(i));
  }
  for (let i = 1; i <= VR_FRAME_COUNT; i++) {
    urls.push(getVrFrameUrl(i));
  }

  Object.values(HERO_IMAGES).forEach((url) => {
    if (!urls.includes(url)) {
      urls.push(url);
    }
  });

  return urls;
}

export async function preloadAllSequenceImages(
  onProgress: (loaded: number, total: number) => void,
  concurrency = 20
): Promise<void> {
  const urls = buildAllAssetUrls();
  const total = urls.length;
  let loaded = 0;
  let cursor = 0;

  onProgress(0, total);

  const loadSingle = (url: string): Promise<void> =>
    new Promise((resolve) => {
      const cached = preloadedImageCache.get(url);
      if (cached && cached.complete && cached.naturalWidth > 0) {
        loaded += 1;
        onProgress(loaded, total);
        resolve();
        return;
      }

      const img = new Image();
      img.decoding = 'async';

      const finish = () => {
        preloadedImageCache.set(url, img);
        loaded += 1;
        onProgress(loaded, total);
        resolve();
      };

      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(finish).catch(finish);
        } else {
          finish();
        }
      };

      img.onerror = () => {
        loaded += 1;
        onProgress(loaded, total);
        resolve();
      };

      img.src = url;
    });

  const worker = async () => {
    while (cursor < total) {
      const currentIdx = cursor++;
      await loadSingle(urls[currentIdx]);
    }
  };

  const workers = Array.from({ length: Math.min(concurrency, total) }, () => worker());
  await Promise.all(workers);
}
