// GovMap API loader
// Loads the official GovMap API script from https://www.govmap.gov.il
// Important: Do NOT download this file locally — always load from the official URL
// to ensure you're using the latest version.

const GOVMAP_API_URL = 'https://www.govmap.gov.il/govmap/api/govmap.api.js';
const GOVMAP_ORIGIN = 'https://www.govmap.gov.il';

let scriptLoadPromise = null;

/**
 * Adds a <link rel="preconnect"> hint for the GovMap domain
 * to speed up the initial connection. Only adds it once.
 */
export const addPreconnectHint = () => {
  if (document.querySelector(`link[rel="preconnect"][href="${GOVMAP_ORIGIN}"]`)) {
    return;
  }
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = GOVMAP_ORIGIN;
  link.crossOrigin = 'anonymous';
  document.head.appendChild(link);
};

/**
 * Dynamically loads the GovMap API script.
 * Returns a promise that resolves with the global `govmap` object.
 * Deduplicates concurrent calls and handles existing script tags (HMR / StrictMode).
 *
 * Retry logic is handled by React Query — this function is a simple loader.
 */
export const loadGovMapScript = () => {
  if (scriptLoadPromise) {
    return scriptLoadPromise;
  }

  addPreconnectHint();

  scriptLoadPromise = new Promise((resolve, reject) => {
    // Already available on window
    if (window.govmap) {
      resolve(window.govmap);
      return;
    }

    // Check for an existing script tag (e.g. from HMR or StrictMode double-mount)
    const existing = document.querySelector(`script[src="${GOVMAP_API_URL}"]`);
    if (existing) {
      const onLoad = () => {
        cleanup();
        window.govmap
          ? resolve(window.govmap)
          : reject(new Error('GovMap API script loaded but govmap object not found'));
      };
      const onError = () => {
        cleanup();
        reject(new Error('Failed to load GovMap API script'));
      };
      const cleanup = () => {
        existing.removeEventListener('load', onLoad);
        existing.removeEventListener('error', onError);
      };
      existing.addEventListener('load', onLoad);
      existing.addEventListener('error', onError);
      return;
    }

    const script = document.createElement('script');
    script.src = GOVMAP_API_URL;
    script.async = true;

    script.onload = () => {
      window.govmap
        ? resolve(window.govmap)
        : reject(new Error('GovMap API script loaded but govmap object not found'));
    };

    script.onerror = () => {
      script.remove();
      scriptLoadPromise = null; // allow retry on next call
      reject(new Error('Failed to load GovMap API script'));
    };

    document.body.appendChild(script);
  });

  return scriptLoadPromise;
};