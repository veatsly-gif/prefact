export type Platform = 'web' | 'telegram';

/**
 * A real Telegram Mini App context is identified by a non-empty `initData`
 * string (or the `tgWebAppData` / `tgWebAppPlatform` fragment Telegram appends
 * when opening the app). The mere presence of `window.Telegram.WebApp` is not
 * enough — extensions, prior sessions, or shims can inject an empty stub.
 */
export function detectPlatform(): Platform {
  if (typeof window === 'undefined') return 'web';

  const hash = window.location.hash ?? '';
  if (hash.includes('tgWebAppData') || hash.includes('tgWebAppPlatform')) {
    return 'telegram';
  }

  const webApp = (
    window as unknown as {
      Telegram?: { WebApp?: { initData?: unknown; platform?: unknown } };
    }
  ).Telegram?.WebApp;

  const initData = typeof webApp?.initData === 'string' ? webApp.initData : '';
  const platform = typeof webApp?.platform === 'string' ? webApp.platform : '';

  if (initData.length > 0) return 'telegram';
  if (platform && platform !== 'unknown') return 'telegram';

  return 'web';
}
