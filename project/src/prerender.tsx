import { lazy, type ComponentType } from "react";

/**
 * True only while pages are being prerendered at build time (Node, no browser).
 * In the browser this is always false, so the site behaves exactly as before.
 */
export const IS_PRERENDER = typeof window === "undefined";

type Loader<P> = () => Promise<{ default: ComponentType<P> }>;
export type PreloadablePage<P = object> = ComponentType<P> & { preload: () => Promise<void> };

/**
 * Like React.lazy, but the page's code can be downloaded in advance with `.preload()`.
 * Once loaded it renders straight away, without showing the loading spinner. This lets
 * the browser take over a prerendered page without the text flashing to a spinner.
 */
export function lazyPage<P extends object>(load: Loader<P>): PreloadablePage<P> {
  let Loaded: ComponentType<P> | null = null;
  const remember = () =>
    load().then((m) => {
      Loaded = m.default;
      return m;
    });
  const Lazy = lazy(remember);
  const Page = ((props: P) => (Loaded ? <Loaded {...props} /> : <Lazy {...props} />)) as PreloadablePage<P>;
  Page.preload = () => remember().then(() => undefined);
  return Page;
}
