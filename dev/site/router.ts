/**
 * Which page the showcase is showing, kept in the URL fragment.
 *
 * A fragment rather than a path, because the site is served as static files from a
 * subdirectory on GitHub Pages: there is no server to rewrite `/calendar` back onto
 * `index.html`, so a real path would 404 the moment anyone reloaded or shared a link.
 * `#/calendar` costs nothing and survives both.
 */

import { widgetById, type Widget } from './catalog'

export const hrefFor = (widget?: Widget): string => `#/${widget?.id ?? 'overview'}`

const idFromHash = (): string => location.hash.replace(/^#\/?/, '').split('/')[0] ?? ''

/** Empty and stale links land on the overview. */
export function startRouter(onRoute: (widget: Widget | undefined) => void): void {
  const resolve = (): void => {
    const wanted = idFromHash()
    const widget = widgetById(wanted)
    if (wanted && wanted !== 'overview' && !widget) {
      history.replaceState(null, '', hrefFor())
    }
    onRoute(widget)
  }

  addEventListener('hashchange', resolve)
  resolve()
}
