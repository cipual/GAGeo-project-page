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
  "@inproceedings{wang2026beyond2dmatching"
];

const requiredJs = [
  "Ground-satellite pairs",
  "Drone-satellite pairs",
  "Triplet evaluation",
  "OOD benchmarks"
];

const paperFigureCardCss = css.match(/\.paper-figure-card\s*\{[^}]+\}/)?.[0] || "";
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
  "Ablation view"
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
if (resourceCardCount !== 5 || emptyResourceCount !== 5) {
  failures.push(`Expected 5 clickable empty resource cards, found ${emptyResourceCount}/${resourceCardCount}.`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Page content validation passed.");
