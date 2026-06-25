# GAGeo / CMA-Loc Project Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adapt the existing Colalab static project-page template into a minimal paper website for GAGeo and CMA-Loc.

**Architecture:** Keep the current single-page static site. Replace placeholder content in `index.html`, generate paper figure images into `static/images/`, and make small CSS/JS compatibility edits only for image-based carousel/gallery content.

**Tech Stack:** Static HTML, Bulma CSS, local `static/css/index.css`, local `static/js/index.js`, Plotly loaded from CDN, MathJax loaded from CDN, `pdftoppm` for PDF-to-PNG asset generation.

---

## Files

- Modify: `index.html`
  - Page metadata, `window.ProjectPageConfig`, nav labels, hero title, authors, resource buttons, carousel slides, overview, method, model, data, results, tables, citation.
- Modify: `static/css/index.css`
  - Small styles for paper figure cards, image-based demo cards, long-title wrapping, and image embeds.
- Modify: `static/js/index.js`
  - Rename the hardcoded t-SNE/scatter fallback labels and clusters from generic demo data to CMA-Loc dataset views.
- Create: `static/images/paper-teaser.png`
- Create: `static/images/method-pipeline.png`
- Create: `static/images/data-pipeline.png`
- Create: `static/images/results.png`
- Create: `static/images/ablation.png`
- Create: `static/images/seg-vis.png`
- Create: `static/images/camera-vis.png`
- Create: `.gitignore`
  - Add `.superpowers/` so visual companion scratch files remain out of git.

## Task 1: Generate Paper Figure Assets

**Files:**
- Create: `static/images/paper-teaser.png`
- Create: `static/images/method-pipeline.png`
- Create: `static/images/data-pipeline.png`
- Create: `static/images/results.png`
- Create: `static/images/ablation.png`
- Create: `static/images/seg-vis.png`
- Create: `static/images/camera-vis.png`

- [ ] **Step 1: Convert PDF figures to PNG**

Run:

```bash
pdftoppm -singlefile -png -r 180 /mnt/data/wly/ECCV26-paper/Figures/teaser.pdf static/images/paper-teaser
pdftoppm -singlefile -png -r 180 /mnt/data/wly/ECCV26-paper/Figures/method_pipeline.pdf static/images/method-pipeline
pdftoppm -singlefile -png -r 180 /mnt/data/wly/ECCV26-paper/Figures/data_pipeline.pdf static/images/data-pipeline
pdftoppm -singlefile -png -r 180 /mnt/data/wly/ECCV26-paper/Figures/results.pdf static/images/results
pdftoppm -singlefile -png -r 180 /mnt/data/wly/ECCV26-paper/Figures/ablation.pdf static/images/ablation
pdftoppm -singlefile -png -r 180 /mnt/data/wly/ECCV26-paper/Figures/seg_vis.pdf static/images/seg-vis
pdftoppm -singlefile -png -r 180 /mnt/data/wly/ECCV26-paper/Figures/camera_vis.pdf static/images/camera-vis
```

Expected: seven PNG files exist under `static/images/`.

- [ ] **Step 2: Inspect generated dimensions**

Run:

```bash
file static/images/paper-teaser.png static/images/method-pipeline.png static/images/data-pipeline.png static/images/results.png static/images/ablation.png static/images/seg-vis.png static/images/camera-vis.png
```

Expected: each file is a PNG image and none are empty.

- [ ] **Step 3: Commit assets**

Run:

```bash
git add static/images/paper-teaser.png static/images/method-pipeline.png static/images/data-pipeline.png static/images/results.png static/images/ablation.png static/images/seg-vis.png static/images/camera-vis.png
git commit -m "Add GAGeo paper figure assets"
```

Expected: commit succeeds with only image assets.

## Task 2: Ignore Visual Companion Scratch Files

**Files:**
- Create: `.gitignore`

- [ ] **Step 1: Add `.superpowers/` to `.gitignore`**

Write:

```gitignore
.superpowers/
```

Expected: `.superpowers/` no longer appears in `git status --short`.

- [ ] **Step 2: Commit ignore rule**

Run:

```bash
git add .gitignore
git commit -m "Ignore Superpowers scratch files"
```

Expected: commit succeeds with `.gitignore`.

## Task 3: Replace Page Metadata And Project Configuration

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Update `<head>` metadata**

Replace generic title, description, keywords, author, OpenGraph, Twitter, and `<title>` strings with GAGeo/CMA-Loc metadata:

```html
<meta name="title" content="GAGeo | Geometry-Aware Cross-View Object Geo-Localization">
<meta name="description" content="Project page for Beyond 2D Matching, introducing CMA-Loc and GAGeo for geometry-aware cross-view object geo-localization.">
<meta name="keywords" content="cross-view geo-localization, object localization, segmentation, CMA-Loc, GAGeo, 3D foundation models">
<meta name="author" content="Liyao Wang, Ruipu Wu, Haojun Xu, Lei Shi, Linjiang Huang, Si Liu">
...
<title>GAGeo | Geometry-Aware Cross-View Object Geo-Localization</title>
```

Expected: browser title and social metadata no longer say `Project Title`.

- [ ] **Step 2: Update `window.ProjectPageConfig`**

Replace placeholder chart/reference/footer data with paper-specific values:

```js
horizontalMetrics: {
  detection: [
    ["TROGeo D->S unseen mAcc", 50.30, "#64748b", "#94a3b8", "rgba(100, 116, 139, 0.13)"],
    ["GAGeo D->S unseen mAcc", 79.16, "#ef4b34", "#f59e0b", "rgba(239, 75, 52, 0.13)"],
    ["GAGeo G->S unseen mAcc", 67.04, "#16a34a", "#22c55e", "rgba(34, 197, 94, 0.13)"]
  ],
  segmentation: [
    ["TROGeo+SPS D->S unseen mIoU", 75.70, "#64748b", "#94a3b8", "rgba(100, 116, 139, 0.13)"],
    ["GAGeo D->S unseen mIoU", 85.11, "#ef4b34", "#f59e0b", "rgba(239, 75, 52, 0.13)"],
    ["GAGeo G->S unseen mIoU", 74.07, "#16a34a", "#22c55e", "rgba(34, 197, 94, 0.13)"]
  ],
  zeroshot: [
    ["TROGeo G->D mAcc", 20.92, "#64748b", "#94a3b8", "rgba(100, 116, 139, 0.13)"],
    ["GAGeo w/o CL G->D mAcc", 38.38, "#f97316", "#facc15", "rgba(249, 115, 22, 0.13)"],
    ["GAGeo G->D mAcc", 43.86, "#ef4b34", "#f59e0b", "rgba(239, 75, 52, 0.13)"]
  ]
}
```

Also update `dataPie`, `verticalCharts`, `references`, and `footer.organization`.

Expected: metric tabs and charts render paper numbers.

## Task 4: Replace Hero, Authors, Resources, And Carousel

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Replace nav and hero title**

Set nav brand to `GAGeo` and replace both hero title copies with:

```html
<span class="title-mark">Beyond 2D Matching:</span> A Unified Single-Stage Framework for Geometry-Aware Cross-View Object Geo-Localization
```

Expected: the existing cola hero remains intact and shows the paper title.

- [ ] **Step 2: Replace authors and affiliations**

Use the existing `authors-block` markup with two author rows:

```html
<p class="team-label">ECCV 2026</p>
<div class="author-line author-line-blue">
  <span class="author-block">Liyao Wang<sup>*</sup>,<sup>1</sup></span>
  <span class="author-block">Ruipu Wu<sup>*</sup>,<sup>1</sup></span>
  <span class="author-block">Haojun Xu<sup>*</sup>,<sup>1</sup></span>
</div>
<div class="author-line author-line-amber">
  <span class="author-block">Lei Shi<sup>2</sup></span>
  <span class="author-block">Linjiang Huang<sup>&dagger;</sup>,<sup>1</sup></span>
  <span class="author-block">Si Liu<sup>1</sup></span>
</div>
<p class="authors-note">* Equal contribution. &dagger; Corresponding author.</p>
```

Expected: no placeholder authors remain.

- [ ] **Step 3: Keep resource buttons clickable with empty links**

Set all five `resource-card` anchors to `href="#"` and keep labels:

```html
<a href="#" target="_blank" class="resource-card">
```

Expected: buttons are clickable placeholders.

- [ ] **Step 4: Replace carousel video slides with image slides**

Use:

```html
<article class="media-tile" data-carousel-slide>
  <img src="static/images/paper-teaser.png" alt="CMA-Loc and GAGeo overview teaser">
  <span class="media-speed-badge">Teaser</span>
</article>
```

Repeat for method, data, and results.

Expected: carousel displays paper figures and preview modal opens images.

## Task 5: Replace Overview, Method, Model, And Data Content

**Files:**
- Modify: `index.html`
- Modify: `static/js/index.js`

- [ ] **Step 1: Replace overview paragraph**

Use concise paper summary text mentioning CVOGL, CMA-Loc, GAGeo, multi-modal prompts, camera poses, and single-stage geometry-aware prediction.

Expected: overview no longer contains generic `Project Title` text.

- [ ] **Step 2: Update interactive method diagram labels**

Map the four existing method steps to:

```text
Multi-view inputs -> Prompt encoding -> Geometry-aware interaction -> Box / mask / pose decoding
```

Expected: clicking or scrolling the method diagram shows paper-specific labels and descriptions.

- [ ] **Step 3: Replace model architecture block with method figure**

Inside the existing `model` section, replace robot/model-arithmetic placeholder content with a paper figure card:

```html
<figure class="paper-figure-card">
  <img src="static/images/method-pipeline.png" alt="GAGeo method pipeline" class="paper-figure-image">
  <figcaption>GAGeo integrates visual tokens, multi-modal referring prompts, and task-specific tokens into a single-stage geometry-aware transformer.</figcaption>
</figure>
```

Expected: no robot/DAgger/model-arithmetic placeholder remains.

- [ ] **Step 4: Replace data text and include dataset figure**

Use CMA-Loc statistics and insert:

```html
<figure class="paper-figure-card">
  <img src="static/images/data-pipeline.png" alt="CMA-Loc dataset construction pipeline" class="paper-figure-image">
  <figcaption>CMA-Loc constructs ground-satellite and drone-satellite instance pairs with multi-modal prompts and pose supervision.</figcaption>
</figure>
```

Expected: dataset section presents CMA-Loc scale and construction.

- [ ] **Step 5: Update hardcoded scatter labels in `static/js/index.js`**

Change fallback and Plotly cluster labels to:

```js
makeCluster("Ground-satellite pairs", "#ef4b34", -1.2, 0.2, 0.4),
makeCluster("Drone-satellite pairs", "#35a7ff", 0.8, 0.8, -0.2),
makeCluster("Triplet evaluation", "#22c55e", 0.2, -1.0, 0.5),
makeCluster("OOD benchmarks", "#f59e0b", 1.35, -0.45, -0.5)
```

Expected: data visualization no longer references human demos/model rollouts.

## Task 6: Replace Results, Gallery, Tables, And Citation

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Update results narrative and metric tabs**

Rename tabs to:

```html
<button class="metric-tab is-active" type="button" data-metric-tab="detection">Detection</button>
<button class="metric-tab" type="button" data-metric-tab="segmentation">Segmentation</button>
<button class="metric-tab" type="button" data-metric-tab="zeroshot">Zero-shot</button>
```

Expected: tabs match config names from Task 3.

- [ ] **Step 2: Replace demo gallery videos with qualitative image cards**

Use image cards for:

- `static/images/results.png`
- `static/images/seg-vis.png`
- `static/images/camera-vis.png`
- `static/images/ablation.png`

Expected: gallery shows paper figures rather than placeholder videos.

- [ ] **Step 3: Replace result tables**

Create two compact tables:

1. Detection headline table with `TROGeo`, `GAGeo Point`, `GAGeo Bbox`, `GAGeo Mask`.
2. Segmentation and zero-shot summary table with `TROGeo + SPS`, `GAGeo Mask`, `GAGeo w/o CL`, `GAGeo Point`.

Expected: table values come from `Sections/experiments.tex` and auto-highlighting still works.

- [ ] **Step 4: Replace final generic paragraph**

Use a paper-specific closeout paragraph explaining that CMA-Loc and GAGeo jointly address dataset and geometry limitations in CVOGL.

Expected: no generic placeholder prose remains in results section.

- [ ] **Step 5: Replace citation**

Use:

```bibtex
@inproceedings{wang2026beyond2dmatching,
  title={Beyond 2D Matching: A Unified Single-Stage Framework for Geometry-Aware Cross-View Object Geo-Localization},
  author={Wang, Liyao and Wu, Ruipu and Xu, Haojun and Shi, Lei and Huang, Linjiang and Liu, Si},
  booktitle={European Conference on Computer Vision},
  year={2026}
}
```

Expected: copy button copies this citation.

## Task 7: Add Minimal Image Styles

**Files:**
- Modify: `static/css/index.css`

- [ ] **Step 1: Add paper figure styles**

Append:

```css
.paper-figure-card {
  margin: 2rem 0 0;
  border: 1px solid var(--panel-border);
  border-radius: 8px;
  background: var(--panel-bg);
  box-shadow: var(--panel-shadow);
  overflow: hidden;
}

.paper-figure-image {
  display: block;
  width: 100%;
  height: auto;
  background: var(--panel-bg-soft);
}

.paper-figure-card figcaption {
  padding: 1rem 1.2rem 1.15rem;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.55;
}

.video-embed-wrap img,
.demo-card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: var(--panel-bg-soft);
}

.demo-card img {
  padding: 1rem;
}
```

Expected: inserted paper figures, carousel images, and gallery images fit their containers.

- [ ] **Step 2: Add long-title guard**

Add a small guard if the hero title overflows on mobile:

```css
.publication-title {
  overflow-wrap: anywhere;
}
```

Expected: long paper title wraps instead of overflowing.

## Task 8: Local Verification And Final Commit

**Files:**
- Verify: `index.html`
- Verify: `static/css/index.css`
- Verify: `static/js/index.js`

- [ ] **Step 1: Search for old placeholders**

Run:

```bash
rg -n "Project Title|Generalist|placeholder|Human demos|Model rollouts|DAgger|robot|Task A|Task B|Task C" index.html static/css/index.css static/js/index.js
```

Expected: no unwanted placeholder references remain. If `placeholder` appears only in intentional README-like text, remove it from page files.

- [ ] **Step 2: Start local server**

Run:

```bash
python -m http.server 8000
```

Expected: server starts at `http://localhost:8000`.

- [ ] **Step 3: Verify page in browser**

Open `http://localhost:8000` and check:

- Hero still animates/collapses.
- Title, authors, affiliations, and resource buttons are present.
- Carousel displays four paper figures.
- Media preview opens carousel images.
- Overview, model, data, results, and citation all contain paper-specific content.
- Plotly charts render or fallbacks remain readable.
- Result tables fit desktop and mobile scroll containers.
- Citation copy button works.

- [ ] **Step 4: Check git diff**

Run:

```bash
git diff --stat
git status --short
```

Expected: changes are limited to page files, generated image assets, and `.gitignore`.

- [ ] **Step 5: Commit implementation**

Run:

```bash
git add .gitignore index.html static/css/index.css static/js/index.js static/images/paper-teaser.png static/images/method-pipeline.png static/images/data-pipeline.png static/images/results.png static/images/ablation.png static/images/seg-vis.png static/images/camera-vis.png
git commit -m "Adapt project page for GAGeo paper"
```

Expected: commit succeeds.
