// window.Kit's types (kit/web/theme.js), for the pages' `tsc` check: no build, nothing
// served. Each page's jsconfig.json includes this file, so `Kit.…` is checked against it,
// and theme.js's own `root.Kit = {…}` is too: a helper added there and not here (or the
// other way round) fails the check. kit/sync.sh copies it next to each copy of theme.js.
//
// The kit's (~/Work/rb/ghostwheel/kit/web/kit.d.ts): change it there, not in a copy.

interface KitRgb { r: number; g: number; b: number }

/** /api/theme's answer: the Omarchy theme's colors.toml keys */
interface KitTheme {
  background?: string; foreground?: string; muted?: string; accent?: string
  red?: string; green?: string; yellow?: string
  dark_foreground?: string; light_foreground?: string; mode?: string
  [key: string]: unknown
}

/** The tokens for a theme: --bg, --fg, --good, … and whether it's dark */
interface KitThemeVars { dark: boolean; vars: Record<string, string> }

/** Kit.h's children: text (never HTML), nodes, nested lists; null/undefined/false are skipped */
type KitKid = Node | string | number | null | undefined | false | KitKid[]

/** Kit.h's attributes: a function is a listener (onclick), true an empty attribute, null/false none */
type KitAttrs = Record<string, unknown> | null | undefined

type KitPushState = "unsupported" | "install" | "denied" | "off" | "on"

interface KitSwipeAction { label: string; color?: string; run(row: HTMLElement): void }
interface KitFlingAction { label: string; color?: string; run(card: HTMLElement): void }
interface KitSheetAction { label: string; danger?: boolean; run?(): unknown }
interface KitRect { left: number; top: number; right: number; bottom: number }
interface KitPlace { left: number; top: number; side: "right" | "left" | "below" | "above" | "none"; arrow: number }

interface KitApi {
  pullToRefresh(onRefresh: () => unknown): HTMLElement | null
  pullTravel(dy: number): number
  PULL_AT: number

  loadTheme(url?: string): Promise<{ theme: KitTheme; dark: boolean } | null>
  applyTheme(t: KitTheme | null | undefined): KitThemeVars | null
  themeVars(t: KitTheme | null | undefined): KitThemeVars | null
  goodColor(green: string | null | undefined, bgHex: string | null | undefined): string
  warnColor(yellow: string | null | undefined, bgHex: string | null | undefined): string
  urgentColor(red: string | null | undefined, bgHex: string | null | undefined): string
  onAccent(accentHex: string | null | undefined): string
  contrastOf(aHex: string, bHex: string): number
  readable(colorHex: string, bgHex: string, fgHex: string, min: number): string

  rgbOf(x: unknown): KitRgb | null
  hex(c: KitRgb): string
  mix(a: KitRgb, b: KitRgb, p: number): KitRgb
  luminance(c: KitRgb): number
  contrast(a: KitRgb, b: KitRgb): number
  isGreen(c: KitRgb): boolean
  isAmber(c: KitRgb): boolean

  h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs?: KitAttrs, kids?: KitKid): HTMLElementTagNameMap[K]
  h(tag: string, attrs?: KitAttrs, kids?: KitKid): HTMLElement

  offline(onChange?: (offline: boolean, saved: number | null) => void): Promise<ServiceWorkerRegistration | null>
  fmtSaved(ms: number | null | undefined, now?: number): string
  autoUpdate(opts?: { every?: number }): boolean
  updateNow(): Promise<boolean>
  sheetDrag(box: HTMLElement, close: () => void): void
  sheetOpen(dlg: HTMLDialogElement): void
  pageChanged(have: string | null | undefined, now: string | null | undefined, ok: boolean, reloadedFor: string | null | undefined): boolean
  push: {
    state(): Promise<KitPushState>
    enable(): Promise<KitPushState>
    disable(): Promise<KitPushState>
    refresh(): Promise<boolean>
  }
  pushButton(): HTMLButtonElement
  badge(n: number | null | undefined): Promise<boolean>
  tick(): void
  share(data: ShareData): Promise<"shared" | "copied" | "cancelled">
  transition(update: () => void): Promise<void>
  keyboard(): void
  swipe<T extends HTMLElement>(row: T, opts: { left?: KitSwipeAction; right?: KitSwipeAction }): T
  swipeTravel(dx: number, width: number): number
  SWIPE_AT: number
  fling(card: HTMLElement, opts: { left?: KitFlingAction; right?: KitFlingAction }): { go(side: "left" | "right"): void }
  flingTilt(dx: number, width: number): number
  FLING_AT: number
  choice(o: { options: { value: string; label: string; hint?: string }[]; value: string; onChange?(value: string): void }): { el: HTMLElement; set(value: string): void; readonly value: string }
  autogrow(ta: HTMLTextAreaElement, max?: number): () => void
  sheet(o: { title?: string; text?: string; actions?: KitSheetAction[]; cancel?: string }): Promise<string | null>
  popover(anchor: Element | null, content: KitKid, opts?: { onClose?(): void }): { close(): void; dialog: HTMLDialogElement }
  popoverPlace(a: KitRect | null, w: number, ht: number, vw: number, vh: number): KitPlace
  privacy(): void
  lock(opts?: { app?: string; after?: number }): Promise<boolean>
  standalone(): boolean
  home(): { href: string; label: string; places: KitPlaceLink[] } | null
  places(json: string | null): KitPlaceLink[]
  placeOf(places: KitPlaceLink[], path: string): string | null
  placeKeys(nav: Element): void
  digit(e: { key?: string; code?: string; shiftKey?: boolean; ctrlKey?: boolean; altKey?: boolean; metaKey?: boolean; isComposing?: boolean; target?: EventTarget | null }, shift?: boolean): number
  zoom(frame: HTMLElement, opts?: { target?: string; state?: Partial<KitZoom>; max?: number; buttons?: boolean }): { apply(): void; reset(): void }
  zoomFit(v: KitZoom, w: number, h: number): KitZoom
  zoomAt(v: KitZoom, s: number, px: number, py: number, w: number, h: number, max?: number): KitZoom
  canvas(frame: HTMLElement, opts?: { target?: string; state?: Partial<KitZoom>; min?: number; max?: number; ignore?: string; box?(): KitBox | null; buttons?: boolean; onChange?(v: KitZoom): void }): { apply(): void; set(v: KitZoom, animate?: boolean): void; fit(box?: KitBox | null, animate?: boolean): void; toWorld(cx: number, cy: number): { x: number; y: number }; state: KitZoom }
  canvasAt(v: KitZoom, s: number, px: number, py: number, min?: number, max?: number): KitZoom
  canvasFit(box: KitBox, w: number, h: number, pad?: number, min?: number, max?: number): KitZoom
  split(box: HTMLElement, opts?: { dir?: "row" | "col"; fracs?: number[] | null; min?: number; onChange?(fracs: number[]): void }): { fracs(): number[] }
  splitFit(fracs: number[] | null | undefined, n: number, min?: number): number[]
  splitDrag(fracs: number[], i: number, d: number, min?: number): number[]
}

/** A picture's zoom in its frame (Kit.zoom), or a whiteboard's view (Kit.canvas): the scale, and where its top left is */
interface KitZoom { s: number; x: number; y: number }

/** A part of a whiteboard's world (Kit.canvas) */
interface KitBox { x: number; y: number; w: number; h: number }

/** One of the home app's places (Kit.home()): its key, its label, its link, the other paths that are it, and its icon (SVG path data, 24 × 24) */
interface KitPlaceLink { key: string; label: string; href: string; also: string[]; icon: string[] }

interface Window { Kit: KitApi }
/** iOS Safari: whether the page runs as the home-screen app */
interface Navigator { standalone?: boolean }
declare var Kit: KitApi
