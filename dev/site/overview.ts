/**
 * The clock gets a full row so its type can grow. The next rows show the wider
 * calendar, controls and sensor readings alongside the smaller cards.
 */

import { html, type TemplateResult } from 'lit'

import { rowsToPx } from '../../src/core/size'
import { widgetById } from './catalog'
import { hrefFor } from './router'
import { SMALL, slotCard } from './stage'

const dashboard = [
  { id: 'clock', span: 'hero' },
  { id: 'calendar', span: 'wide' },
  { id: 'controls', span: 'wide' },
  { id: 'complications', span: 'wide' },
  { id: 'battery', span: 'small' },
  { id: 'reminders', span: 'small' },
] as const

export const overview = (): TemplateResult => html`
  <div class="canvas overview-canvas">
    <div
      class="overview-grid"
      style=${`--overview-card-height:${rowsToPx(SMALL.rows)}px;--overview-clock-height:${rowsToPx(SMALL.rows + 1)}px`}
    >
      ${dashboard.map(({ id, span }) => {
        const widget = widgetById(id)
        if (!widget) return
        return html`
          <section class=${`overview-widget overview-${span}`}>
            <div class="overview-card">${slotCard(`overview:${id}`, widget.tag)}</div>
            <h2><a href=${hrefFor(widget)}>${widget.name}</a></h2>
          </section>
        `
      })}
    </div>
  </div>
`
