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
  "static/images/ablation.png",
  "data-metric-tab=\"detection\"",
  "data-metric-tab=\"segmentation\"",
  "data-metric-tab=\"zeroshot\"",
  "@inproceedings{wang2026beyond2dmatching"
];

const requiredJs = [
  "Ground-satellite pairs",
  "Drone-satellite pairs",
  "Triplet evaluation",
  "OOD benchmarks"
];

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
