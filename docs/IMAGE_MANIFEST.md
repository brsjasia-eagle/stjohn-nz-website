# Image manifest — photographic curation, 11 September 2026

## Publication status — updated 12 September 2026

**114 source photographs visually inspected; four selected photographs approved by the user and integrated in the new Preview.**

The supplied directory is `Images/` (capital I). All 114 JPEGs were decoded, measured, hashed and visually inspected in ten numbered contact sheets; shortlisted frames were also opened at native resolution. Originals remain unchanged. No byte-identical duplicates; seven near-duplicate pairs are grouped below.

The initial editorial Preview held the photographs pending approval. The user subsequently instructed, “Approve everything for me”. This authorises the shortlisted photographs for this Preview; the recorded basis is the user's approval of the supplied selection, not independently verified model releases or photographer licences. Unknown identities and locations remain unnamed. Captions explicitly identify the wider Community, so no photograph claims to show Christchurch or the current local brothers. Mixed groups, children and sensitive pastoral encounters remain excluded. This approval does not establish factual/canonical review, Fr John's personal proof, or permission to launch Production.

## USED images

All derivatives are static imports from `src/assets/photography/` through the server component `src/components/community-photo.tsx`. The header/footer official logos and other pages' formal hero logos remain; Home's photographic hero replaces its decorative logo panel. Logo provenance remains in `docs/brand/README.md`.

| Original source | Derivative filename | Dimensions | Factual alt text | Crop / focal treatment | Public-use confidence and unresolved question |
|---|---|---|---|---|---|
| `Images/freres_saint_jean_vocation1.jpg` | `brothers-in-conversation.webp` | 925 × 587 | Brothers speaking together outside a doorway. | 75 px trimmed from the left of the 1000 × 587 original to remove a partial foreground figure; complete derivative ratio retained. Stronger headroom than vocation3. | User-approved for this Preview. Identities, location and independent rights documentation unestablished; no claims made. |
| `Images/freres_saint_jean_vocation5.jpg` | `brothers-walking-together.webp` | 1000 × 587 | Four brothers walking outdoors. | Full source frame; central head near upper edge, so no vertical cropping. | User-approved for this Preview. Names/location unestablished; no claim these are current local brothers. |
| `Images/freres_saint_jean_lecture.jpg` | `brother-reading.webp` | 632 × 371 | A brother reading while seated on a bench. | Full source frame, narrow editorial column; never a full-width hero. | User-approved for this Preview. No personal identity or building/location inferred. |
| `Images/freres_saint_jean_priere4.jpg` | `brother-in-adoration.webp` | 1000 × 587 | A brother facing the Blessed Sacrament in a chapel. | Full source frame; retain brother on right and monstrance on left. | User-approved for this Preview. Chapel unknown; never identified as Stella Maris. |

### Placement and purpose

Each usage has the caption “Life in the wider Community of Saint John.” All use the source-specific alt text and crop treatment above. Photos communicate factual activity; none is decorative or given emotional/identity claims.

| Page | Section | Derivative | Purpose |
|---|---|---|---|
| Home | Come and See hero | `brothers-in-conversation.webp` | Meet actual brothers before extended explanation; eager/high-priority loading. |
| Home | Saint John | `brother-in-adoration.webp` | Make the invitation to remain with Christ visible. |
| Home | Three Wisdoms | `brother-reading.webp` | Show the ordinary practice of study beside three brief ideas. |
| Our Life | Prayer and adoration | `brother-in-adoration.webp` | Show adoration without implying a local chapel. |
| Our Life | Common life | `brothers-in-conversation.webp` | Show an unposed exchange between brothers. |
| Our Life | Why we study | `brother-reading.webp` | Anchor the three wisdoms in a recognisable activity. |
| Our Life | Daily rhythm | `brothers-walking-together.webp` | Give visual breathing room beside the seven daily moments. |
| Vocations | Brother first | `brothers-walking-together.webp` | A restrained introduction to shared religious life. |
| Come and See | Experience the ordinary life | `brothers-in-conversation.webp` | Put human encounter beside the four concise experience cards. |
| Come and See | Who it is for | `brothers-walking-together.webp` | Space for reflection beside the free-discernment invitation. |

**Density:** Home 3, Our Life 4, Vocations 1, Come and See 2; all other routes 0 new photographs. Four unique assets reused, ten placements.

The four derivatives total **203,346 bytes (198.6 KiB)** versus **484,821 source bytes** (58.1% smaller). WebP quality 84, effort 6; no upscaling, synthetic content, retouching, colour grading or text baked into images. Metadata is stripped from derivatives by Sharp's default output; originals retain their metadata. A preliminary study alternative also exists locally as `brother-at-study.webp`; it is not part of the final four.

## Responsive implementation and verification

Next/Image static imports supply intrinsic width/height; responsive `sizes`, normal-flow `height: auto` and a 632 px maximum figure width preserve the compositions. The Home hero loads eagerly with high fetch priority; all other photographs load lazily. There is no client component, image overlay, cover cropping, source upscaling or alternate generated imagery. Next's optimiser serves appropriately sized variants; CSS never changes the source aspect ratio.

The original private candidate checks covered all four images at 1440, 1280, 1024, 768, 430, 390 and 320 px (28 checks). Integrated page QA repeats those seven widths across all 13 routes, records every image's rendered ratio and broken-image status, and captures all ten placements individually at each width. Evidence is local under `artifacts/photo-audit/qa/`; results and performance are summarised in `EDITORIAL_PHOTO_PASS.md`.

## Portraits

- Fr John: none selected. No supplied source establishes his identity.
- Fr Sean Mary: none selected. No supplied source establishes his identity.
- Fr Michael Therese: none selected. No supplied source establishes his identity.
- `vocation2.jpg`, `formation6.jpg`, `fr_thomas.jpg` and other close views must not be repurposed as one of these men based on appearance or filename.

## STRONG UNUSED CANDIDATES

All filenames below are relative to `Images/` and retain their `freres_saint_jean_` prefix.

| File | Why it is useful / why unused |
|---|---|
| `freres_saint_jean_formation2.jpg` | Strong desk/study activity and window light. Source already clips the top of the head; cannot satisfy a strict no-cut-head composition without fabricating missing content. Rights/consent also outstanding. |
| `freres_saint_jean_formation3.jpg` | Clear books and note-taking detail. Warm light; narrower supporting use only. Rights and handwritten-page context unverified; not used to substitute for actual brothers. |
| `freres_saint_jean_divers2.jpg` | Intimate guitar/hand detail, source naturally hides the face. Could support ordinary recreation after rights/context review. |
| `freres_saint_jean_priere2.jpg` | A clear bodily gesture of prayer. Needs context and permission for a personal devotional moment; no location claim. |
| `freres_saint_jean_priere6.jpg` | Strong candlelit monstrance detail with space and restrained contrast. No identifiable person. Not used merely to meet an image quota or replace the requested documentary life. |
| `freres_saint_jean_temoignage1.jpg` | Natural fraternal greeting, good interaction. Tight framing and another face at the edge make it less adaptable; consent/context outstanding. |
| `freres_saint_jean_vocation3.jpg` | Good expressions, but a tighter alternative to the chosen vocation1. Do not use both frames. |

## Duplicate / near-duplicate groups

These are visual grouping decisions, not invented event or identity claims. No byte-identical copies exist.

| Group | Files (common `freres_saint_jean_` prefix) | Selection |
|---|---|---|
| N1 | `edv.jpg`, `jeunes.jpg` | Same outdoor conversation image with different processing/framing; hold both for mixed-group consent. |
| N2 | `conference8.jpg`, `conference9.jpg` | Same stage/speaker sequence; 9 has head raised; neither selected. |
| N3 | `jeunes11.jpg`, `jeunes5.jpg` | Snow-jump sequence; hold both for age/consent review. |
| N4 | `retraite11.jpg`, `retraite2.jpg` | Same wayside cross from different framing/exposure; neither selected. |
| N5 | `saint_joseph.jpg`, `st_joseph.jpg` | Same icon with different crop; neither selected. |
| N6 | `terre_sainte_2.jpg`, `terre_sainte_3.jpg` | Same architectural subject with related framing/processing; neither selected. |
| N7 | `vocation1.jpg`, `vocation3.jpg` | Same doorway conversation burst; choose 1 only; user-approved for Preview. |

Related visual subjects are not automatically near-duplicates: the different prayer/monstrance views, altar details and broader retreat architecture remain separate inventory entries.

## REVIEW REQUIRED

**The four selected photographs are approved as recorded above. Unselected sensitive or unidentified material is not covered by an inferred factual clearance.** Particular caution applies to:

- Children or potentially young subjects: `enfants2`, `famille2`, `famille4`, `famille5`, `solidarite1`, `solidarite2`, `jeunes2`, `chemin_croix2`, `montpellier1`, and other youth/camp/festival/pilgrimage groups. Do not infer age or consent from appearance.
- Private or potentially sensitive pastoral encounters: `celebration5`, `celebration9`, `handicap`, and small accompaniment groups. The photograph does not establish a disability, sacrament, confidential conversation or other status; the visual context warrants review, not labelling.
- Mixed adult groups, lay visitors, religious sisters, families and public event audiences: individual public-use context is unknown even when the photograph looks public.
- Unselected photographs of religious brothers: no face is named from appearance and no local assignment is inferred. The selected four rely on the user approval recorded above; broader rights documentation has not been independently verified.
- Standalone artwork and scenic details: photographer/artwork provenance is not supplied; none is used simply to fill space.

The complete private inventory contains every source's path, dimensions, bytes/hash, subject, orientation, quality, composition, expression/lighting notes, crop potential, duplicate group, likely role and review status: `artifacts/photo-audit/source-inventory.json`. The ten source contact sheets are `artifacts/photo-audit/sheet-01.jpg` through `sheet-10.jpg`. These materials are local-only so the source photographs, including children, do not enter a published deployment.

## Slots deliberately left empty

- Mission/apostolate: no selected frame meets this pass’s quality, context and public-use requirements. No average event photo inserted to fill the slot.
- In New Zealand: confirmed Christchurch priory, local brothers, apostolate and local prayer photographs; none established by source information.
- Meet the Brothers: all three identified portraits and a confirmed local community photograph.
- Pray With Us / Contact: a verified local prayer/priory image.
- Our Story: deliberately no image beside abuse or victims' material.
- Our Founder / Safeguarding / Donate / Privacy: no decorative photography needed.
