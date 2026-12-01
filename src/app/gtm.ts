/**
 * Google Tag Manager integration.
 * Paste your container ID (GTM-XXXXXXX) below once you create it at
 * https://tagmanager.google.com — while empty, nothing is loaded.
 */
export const GTM_ID = 'GTM-KHG3WGJM';

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

let initialized = false;

/** Injects the GTM snippet (script + noscript iframe). Safe to call multiple times. */
export function initGtm(): void {
  if (initialized || !GTM_ID) return;
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);

  const noscript = document.createElement('noscript');
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`;
  iframe.height = '0';
  iframe.width = '0';
  iframe.style.display = 'none';
  iframe.style.visibility = 'hidden';
  noscript.appendChild(iframe);
  document.body.insertBefore(noscript, document.body.firstChild);
}

/** Pushes a custom event to the dataLayer (visible in GTM preview / GA4). */
export function trackEvent(event: string, params: Record<string, unknown> = {}): void {
  if (!GTM_ID) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
