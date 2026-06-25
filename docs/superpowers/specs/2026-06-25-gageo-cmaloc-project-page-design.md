# GAGeo / CMA-Loc Project Page Design

Date: 2026-06-25

## Goal

Adapt the existing Colalab static project-page template for the paper:

**Beyond 2D Matching: A Unified Single-Stage Framework for Geometry-Aware Cross-View Object Geo-Localization**

The implementation must be a minimal modification of the current repository. It should keep the existing static `HTML + CSS + JavaScript` architecture and preserve the current visual shell, including the Colalab/cola hero, navigation behavior, dark mode, resource cards, carousel, interactive sections, Plotly charts, enhanced tables, citation copy button, and responsive layout.

## Approved Direction

Use the **A1 minimal adaptation** direction:

- Keep the current cola/Colalab hero animation and page structure.
- Replace placeholder paper content with the ECCV26 paper's real content.
- Convert selected paper PDF figures into web-friendly image assets and insert them into existing template slots.
- Keep all resource buttons clickable, but leave their actual URLs empty for later manual filling.
- Avoid a visual redesign, framework migration, or large layout rewrite.

## Source Content

Paper source directory:

`/mnt/data/wly/ECCV26-paper`

Primary source files:

- `main.tex` for title, authors, institutions, abstract, keywords, teaser caption, and BibTeX metadata.
- `Sections/intro.tex` for overview motivation and contributions.
- `Sections/datasets.tex` for CMA-Loc dataset statistics and construction.
- `Sections/method.tex` for GAGeo model details.
- `Sections/experiments.tex` for quantitative comparisons, ablations, and qualitative result claims.
- `Figures/*.pdf` for teaser, data pipeline, method pipeline, results, ablation, segmentation, and camera visualization assets.

## Page Structure

### Hero

Keep the existing `project-hero` section and cola animation. Replace the placeholder title with the full paper title:

`Beyond 2D Matching: A Unified Single-Stage Framework for Geometry-Aware Cross-View Object Geo-Localization`

The collapsed title bar should use the same title. The nav brand should read `GAGeo` or `CMA-Loc / GAGeo` while retaining the existing logo image.

### Authors And Affiliations

Replace placeholder authors with:

- Liyao Wang
- Ruipu Wu
- Haojun Xu
- Lei Shi
- Linjiang Huang
- Si Liu

Use paper footnotes:

- Liyao Wang, Ruipu Wu, and Haojun Xu are equal contributors.
- Linjiang Huang is the corresponding author.

Use affiliations:

- Beihang University, Beijing, China
- Meituan, Beijing, China

The implementation may simplify the multi-row author styling while staying within the existing `authors-block`, `author-line`, and `author-block` classes.

### Resource Buttons

Keep the existing five resource cards:

- Paper
- Supplementary
- Code
- Weights
- Datasets

All five buttons must remain clickable. Their URLs should be left as empty placeholders for the user to fill later. Use `href="#"` or an equivalent non-destructive placeholder, and keep `target="_blank"` if already present.

### Media Carousel

Reuse the existing carousel module. Replace the current placeholder video slides with image slides that use paper figure assets. The required carousel assets are:

- `teaser`
- `method_pipeline`
- `data_pipeline`
- `results`

The implementation should update the slide markup and any needed small CSS/JS compatibility code so images render correctly while the existing carousel controls, dots, and preview behavior remain available.

### Overview

Replace the placeholder overview paragraph with a concise summary:

- Cross-view object geo-localization locates a prompted object from ground or drone view in geo-tagged reference imagery.
- Existing methods rely heavily on 2D appearance matching and limited datasets.
- The paper contributes CMA-Loc, a large-scale multi-prompt dataset, and GAGeo, a geometry-aware single-stage framework built on a 3D foundation model backbone.

### Model

Retain the existing `model` section. Replace placeholder text and diagram labels with GAGeo concepts:

- Frozen DINOv2 visual tokens.
- SAM2 prompt encoder for point, bounding box, and mask prompts.
- `pi3` 3D foundation model backbone.
- Task-specific object and position tokens.
- Single-stage prediction of bounding boxes, segmentation masks, camera position, and camera rotation.
- Contrastive learning with satellite view as a universal anchor for zero-shot ground-to-drone transfer.

The existing interactive method diagram should be reused with updated step labels, for example:

1. Multi-view inputs
2. Prompt encoding
3. Geometry-aware cross-view interaction
4. Box / mask / pose decoding

### Data

Retain the existing `data` section. Replace placeholder dataset text and charts with CMA-Loc facts:

- 223,767 total instance pairs.
- 112,063 ground-satellite pairs.
- 111,704 drone-satellite pairs.
- 77,200 locations.
- 8 global cities.
- Point, bounding box, and mask prompts.
- Camera pose metadata.
- Standard field-of-view ground imagery rather than panoramic-only data.

The existing Plotly chart configuration should be updated to show dataset composition and/or prompt/modal coverage. Do not add a new charting library.

### Results

Retain the existing `results` section. Replace placeholder metrics and tables with a compact subset of the paper's key results:

- Detection comparison across drone-to-satellite and ground-to-satellite.
- Segmentation comparison across seen and unseen settings.
- Zero-shot ground-to-drone headline result.
- Ablation summary showing contributions from deep supervision, contrastive learning, and camera pose loss.

The results narrative should emphasize:

- GAGeo outperforms prior methods on detection and segmentation.
- The method remains strong in unseen scenes.
- It supports zero-shot ground-to-drone localization through the satellite-anchor contrastive loss.

Use the existing enhanced table styling. Dense full-paper tables may be shortened for readability on the web page, but headline values must come from the paper.

### Citation

Replace the placeholder BibTeX with:

```bibtex
@inproceedings{wang2026beyond2dmatching,
  title={Beyond 2D Matching: A Unified Single-Stage Framework for Geometry-Aware Cross-View Object Geo-Localization},
  author={Wang, Liyao and Wu, Ruipu and Xu, Haojun and Shi, Lei and Huang, Linjiang and Liu, Si},
  booktitle={European Conference on Computer Vision},
  year={2026}
}
```

If the paper venue metadata changes later, the citation can be edited manually.

## Asset Plan

Convert selected PDF figures from `/mnt/data/wly/ECCV26-paper/Figures/` into PNG files under `static/images/`.

Expected generated assets:

- `static/images/paper-teaser.png`
- `static/images/method-pipeline.png`
- `static/images/data-pipeline.png`
- `static/images/results.png`
- `static/images/ablation.png`
- Optional: `static/images/seg-vis.png`
- Optional: `static/images/camera-vis.png`

Use existing local tools such as `pdftoppm` when available. Avoid changing the original paper directory.

## JavaScript And Configuration

Update `window.ProjectPageConfig` in `index.html` rather than introducing new runtime files.

Planned configuration changes:

- Set metadata, social text, and page title to the paper.
- Update `horizontalMetrics` with relevant result summaries.
- Update `verticalCharts` with compact detection, segmentation, or ablation summaries.
- Update `dataPie` to represent CMA-Loc composition.
- Update `references` to reflect the main paper and important related works only if needed by inline reference cards.
- Keep existing chart rendering functions in `static/js/index.js`.

Only edit `static/js/index.js` if existing image support or carousel behavior requires a small compatibility adjustment.

## Styling Constraints

Preserve the template's current look and interaction model. CSS edits should be small and scoped.

Allowed CSS changes:

- Minor typography adjustments for the long paper title.
- Image-tile styling if carousel slides change from videos to images.
- Small table/chart spacing fixes after real data is inserted.

Avoid:

- Rebuilding the hero visual system.
- Removing dark mode.
- Replacing Bulma.
- Introducing a new CSS framework.
- Creating a landing-page redesign.

## Testing And Verification

Verification should include:

- Start a local static server with `python -m http.server`.
- Open the page through the local server rather than `file://`.
- Check desktop and mobile widths for title wrapping, author wrapping, resource row layout, carousel, tables, and citation.
- Confirm all local assets load.
- Confirm all five resource buttons are clickable placeholders.
- Confirm the citation copy button still works.
- Confirm existing JavaScript console errors are not introduced by the edits.

## Out Of Scope

The following are intentionally out of scope for the minimal adaptation:

- Final public URLs for paper, code, weights, or dataset.
- A full custom visual redesign around ground/drone/satellite geometry.
- New build tooling.
- Backend functionality.
- Rewriting all paper tables in full.
- Editing the source paper repository.
