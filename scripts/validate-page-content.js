const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

const html = read("index.html");
const css = read("static/css/index.css");
const js = read("static/js/index.js");
const allPageText = `${html}\n${css}\n${js}`;

const requiredHtml = [
  "Beyond 2D Matching: A Unified Single-Stage Framework for Geometry-Aware Cross-View Object Geo-Localization",
  "CMA-Loc",
  "GAGeo",
  "Liyao Wang",
  "Ruipu Wu",
  "Haojun Xu",
  "Lei Shi",
  "Linjiang Huang",
  "Si Liu",
  "Beihang University",
  "Meituan",
  "static/images/paper-teaser.png",
  "static/images/method-pipeline.png",
  "static/images/data-pipeline.png",
  "static/images/results.png",
  "static/images/seg-vis.png",
  "static/images/camera-vis.png",
  "https://arxiv.org/abs/2606.30576",
  "https://github.com/buaa-colalab/GAGeo",
  "https://huggingface.co/cipual/GAGeo",
  "https://huggingface.co/datasets/cipual/CMA-Loc",
  "<section class=\"media-band\" hidden>",
  "<div class=\"method-diagram-scroll\" data-method-diagram hidden>",
  "<div class=\"model-architecture-canvas system-architecture\" role=\"img\" aria-label=\"GAGeo token interaction diagram\" hidden>",
  "<div class=\"interactive-data-panel\" hidden>",
  "Berlin",
  "Chicago",
  "London",
  "Los Angeles",
  "Moscow",
  "New York",
  "Paris",
  "Tokyo",
  "cmaloc-detection-mask",
  "cmaloc-segmentation-mask",
  "cmaloc-zero-shot",
  "CVOGL-Seg Detection",
  "CVOGL-Seg Segmentation",
  "OCGNet",
  "pi^3: Permutation-Equivariant Visual Geometry Learning",
  "https://arxiv.org/abs/2507.13347",
  "<a class=\"inline-ref\" href=\"#ref-model\" data-ref=\"ref-model\">[1]</a>",
  "demo-card demo-card-centered",
  "demo-card demo-card-lifted",
  "@inproceedings{wang2026beyond2dmatching"
];

const requiredJs = [
  "Ground-satellite pairs",
  "Drone-satellite pairs",
  "Triplet evaluation",
  "OOD benchmarks",
  "lowerIsBetter",
  "Math.min(...values)"
];

const paperFigureCardCss = css.match(/\.paper-figure-card\s*\{[^}]+\}/)?.[0] || "";
const publicationTitleCss = css.match(/\.publication-title\s*\{[^}]+\}/)?.[0] || "";
const demoCardCenteredCss = css.match(/\.demo-card-centered img\s*\{[^}]+\}/)?.[0] || "";
const demoCardLiftedCss = css.match(/\.demo-card-lifted img\s*\{[^}]+\}/)?.[0] || "";
const requiredPaperFigureCardCss = [
  "width: min(100%, var(--content-measure));",
  "margin: 2rem auto 0;"
];
const hiddenCss = css.match(/\[hidden\]\s*\{[^}]+\}/)?.[0] || "";
const tablesWrapCss = css.match(/\.tables-wrap\s*\{[^}]+\}/)?.[0] || "";

const requiredAssets = [
  "static/images/paper-teaser.png",
  "static/images/method-pipeline.png",
  "static/images/data-pipeline.png",
  "static/images/results.png",
  "static/images/ablation.png",
  "static/images/seg-vis.png",
  "static/images/camera-vis.png"
];

const bannedPageText = [
  "Project Title",
  "An Open-Source Generalist Research Project",
  "Human demos",
  "Model rollouts",
  "Generalist rollout",
  "Long-horizon execution",
  "DAgger",
  "Task A",
  "Task B",
  "Task C",
  "placeholder"
];

const bannedHtmlText = [
  "metrics-dashboard",
  "Token and backbone studies",
  "Point-Prompt Ablation",
  "Ablation view",
  "data-ref=\"ref-main\"",
  "data-ref=\"ref-data\"",
  "[2]</a>",
  "[3]</a>",
  "model-architecture-legend"
];

const failures = [];

for (const text of requiredHtml) {
  if (!html.includes(text)) {
    failures.push(`index.html is missing required text: ${text}`);
  }
}

for (const text of requiredJs) {
  if (!js.includes(text)) {
    failures.push(`static/js/index.js is missing required text: ${text}`);
  }
}

if (js.includes("reference-url")) {
  failures.push("static/js/index.js should not render a visible reference URL.");
}

for (const text of requiredPaperFigureCardCss) {
  if (!paperFigureCardCss.includes(text)) {
    failures.push(`.paper-figure-card is missing required layout rule: ${text}`);
  }
}

if (!hiddenCss.includes("display: none !important;")) {
  failures.push("[hidden] is missing display: none !important;");
}

if (!tablesWrapCss.includes("grid-template-columns: 1fr;")) {
  failures.push(".tables-wrap is missing single-column readable table layout.");
}

if (!publicationTitleCss.includes("font-size: min(max(40px, 4vw), 76px);")) {
  failures.push(".publication-title is missing the reduced responsive font size.");
}

if (!demoCardCenteredCss.includes("transform: translateY(1.6rem);")) {
  failures.push(".demo-card-centered img is missing the downward image offset.");
}

if (!demoCardLiftedCss.includes("transform: translateY(-2rem);")) {
  failures.push(".demo-card-lifted img is missing the upward image offset.");
}

for (const asset of requiredAssets) {
  if (!exists(asset)) {
    failures.push(`Missing generated asset: ${asset}`);
  }
}

for (const text of bannedPageText) {
  if (allPageText.includes(text)) {
    failures.push(`Found old placeholder text: ${text}`);
  }
}

for (const text of bannedHtmlText) {
  if (html.includes(text)) {
    failures.push(`Found removed HTML text: ${text}`);
  }
}

const resourceCardCount = (html.match(/class="resource-card"/g) || []).length;
const emptyResourceCount = (html.match(/<a href="#" target="_blank" class="resource-card">/g) || []).length;
if (resourceCardCount !== 5 || emptyResourceCount !== 1) {
  failures.push(`Expected 4 filled resource cards and 1 empty supplementary card, found ${resourceCardCount - emptyResourceCount}/${resourceCardCount}.`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Page content validation passed.");
