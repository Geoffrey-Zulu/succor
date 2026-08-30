# Succor Innovations — brand guidelines

Reg. No. 120261051266 · Lusaka, Zambia
Tagline: **Technology That Truly Cares**

Re-published from `export/README.txt` in the design reference folder so these
rules survive after that folder is removed from the repository. See the
[architecture spec](../) decision log for how this relates to the SPA build.

## The mark: "The Clasp"

Two arcs reach toward each other but never close — a giving hand and a
receiving hand — with an orange node as the person they hold. This is the
canonical direction; the other two explored directions ("The Trace" and
"The Aperture") are archived under `docs/brand-archive/logos/` and are not
used anywhere in the app.

Source of truth for the mark: `packages/ui/src/assets/brand/*.svg`, mirrored
in `packages/ui/src/primitives/LogoMark.tsx`.

| File | Use |
|---|---|
| `mark-fullcolour.svg` | Default. White and light backgrounds. |
| `mark-teal.svg` | Single-colour teal. One-plate print, merch. |
| `mark-black.svg` | Pure black. Stamps, fax, photocopies. |
| `mark-white-reversed.svg` | White mark on dark. Embroidery, dark signage/slides. |
| `app-icon.svg` | Rounded square — favicon, social avatars, app icons. |

SVG only — never send a raster screenshot of the mark to a supplier.

## Colours

| Name | Hex | Role |
|---|---|---|
| Deep Teal | `#0F5566` | Primary — headers, mark, CTAs |
| Growth Green | `#5E9A72` | Secondary accent, positive states |
| Warm Orange | `#E08A3C` | The mark's node — one accent per layout, never body text |
| Trusted Gray | `#7B8FA3` | Secondary text, support lines |
| Ink | `#0E2A33` | Body text, dark backgrounds |

All combinations meet WCAG AA on their intended background. The SPA's
computed `color-mix()` text tints are verified separately in automated
contrast tests — see the architecture spec, §4.

## Typography — reconciled

The original brand strategy named **Sora** (display) and **IBM Plex Sans**
(body). The reference website that this app replicates,
`Succor Website.dc.html`, was actually built on **Barlow Condensed**
(headings) and **Barlow** (body). Because the website is the literal
replication target, this app treats **Barlow Condensed / Barlow as
authoritative** and this document has been updated to match reality rather
than the original strategy doc. Flag this back to whoever owns the brand
system if that was unintentional.

Both are self-hosted from `apps/web/public/fonts/` (latin subset,
`font-display: swap`) rather than loaded from the Google Fonts CDN.

## Rules

- **Clear space** — equal to the orange node's diameter, on all four sides.
- **Minimum size** — 16px on screen, 8mm in print.
- **Never** — add gradients, drop shadows, outlines or rotation. Stretch the
  lockup. Re-letter the wordmark. Recolour the node. Place the mark on a
  busy photo without a solid panel behind it.

## Still to come

Real photography for the hero, "why the name," selected-work and team
sections (tracked as content debt — see the architecture spec, §3). Case
studies to replace the three placeholder work items. Three directors'
names/titles to fill the team section. PNG exports of stationery/social
templates and a full brand guidelines PDF were still pending as of the
original brand handoff.
