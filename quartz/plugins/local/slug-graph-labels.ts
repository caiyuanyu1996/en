/**
 * Local emitter: rewrite the `title` stored in `static/contentIndex.json` so the
 * graph / explorer sidebar render the short English slug instead of the long
 * Chinese frontmatter title.
 *
 * Scope note:
 * - The page's own H1 still comes from `fileData.frontmatter.title` (article-title
 *   component reads it at render time), so the body heading is unchanged.
 * - Only the serialized content index entry is touched here; search still matches
 *   against `content` / `tags`, and backlinks resolve by slug.
 * - This runs as an emitter right before the built-in ContentIndex writes the JSON,
 *   mutating the shared `ctx.contentIndex` Map in place.
 */
import type { QuartzEmitterPlugin } from "../types"
import type { BuildCtx } from "../../util/ctx"
import type { ContentIndexMap } from "../builtins/contentIndex"
import { simplifySlug } from "../../util/path"

/** Last slug segment (`ads/conversion-value` -> `conversion-value`). */
function slugLabel(fullSlug: string): string {
  const simple = simplifySlug(fullSlug)
  if (simple === "/") return "index"
  const segments = simple.split("/").filter(Boolean)
  return segments[segments.length - 1] ?? simple
}

/**
 * Emit nothing of its own; it only normalizes titles in the shared content index
 * ahead of the ContentIndex emitter.
 */
export const SlugGraphLabels: QuartzEmitterPlugin = () => {
  const normalize = (ctx: BuildCtx) => {
    const index = ctx.contentIndex as ContentIndexMap | undefined
    if (!index) return
    for (const [fullSlug, entry] of index) {
      // Tag pages live under `tags/...`; leave their `#tag` labels alone.
      if (fullSlug.startsWith("tags/")) continue
      entry.title = slugLabel(fullSlug)
    }
  }

  return {
    name: "SlugGraphLabels",
    emit: (ctx) => {
      normalize(ctx)
      return Promise.resolve([])
    },
    partialEmit: (ctx) => {
      normalize(ctx)
      return Promise.resolve([])
    },
  }
}

export default SlugGraphLabels
