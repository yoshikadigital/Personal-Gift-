import { COMIC_ASSETS } from '../types';

const decodedCache = new Map<string, Promise<void>>();

export function preloadImage(
  src: string,
  priority: 'high' | 'low' | 'auto' = 'auto'
): Promise<void> {
  if (!src || typeof window === 'undefined') return Promise.resolve();
  const existing = decodedCache.get(src);
  if (existing) return existing;

  const promise = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    try {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = priority;
    } catch {
      // ignore unsupported browsers
    }
    img.src = src;
    const finish = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => resolve(), () => resolve());
      } else {
        resolve();
      }
    };
    if (img.complete && img.naturalWidth > 0) {
      finish();
    } else {
      img.onload = finish;
      img.onerror = () => resolve();
    }
  });

  decodedCache.set(src, promise);
  return promise;
}

export function preloadOpeningAssets(): void {
  void preloadImage(COMIC_ASSETS.doghouse, 'high');
  void preloadImage(COMIC_ASSETS.figoSad, 'high');
  void preloadImage(COMIC_ASSETS.openingGift, 'high');
}

export function preloadGiftAssets(): () => void {
  const urls = [
    COMIC_ASSETS.figoSnowglobe,
    COMIC_ASSETS.figoTickets,
    COMIC_ASSETS.figoTreats,
    COMIC_ASSETS.figoStarry,
    COMIC_ASSETS.midnightChristmas,
  ];
  const run = () => {
    for (const url of urls) {
      void preloadImage(url, 'low');
    }
  };
  if (typeof window === 'undefined') return () => {};
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (typeof win.requestIdleCallback === 'function') {
    const id = win.requestIdleCallback(run, { timeout: 600 });
    return () => {
      win.cancelIdleCallback?.(id);
    };
  }
  const tid = globalThis.setTimeout(run, 250);
  return () => globalThis.clearTimeout(tid);
}
