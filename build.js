/* build.js - Node.js script to generate dist files and inject component array */

const fs = require("fs");
const path = require("path");

const componentsDir = path.join(__dirname, "components");
const distDir = path.join(__dirname, "dist");
const templateFile = path.join(__dirname, "index.template.html");
const outputFile = path.join(__dirname, "index.html");

// Ensure dist directory exists
if (!fs.existsSync(distDir)) fs.mkdirSync(distDir);

// Collect all component directories
const components = fs.readdirSync(componentsDir).filter((name) => {
  return fs.statSync(path.join(componentsDir, name)).isDirectory();
});

let cssBundle = "";
let jsBundle = "";
let indexComponentsArray = [];

components.forEach((comp) => {
  const compPath = path.join(componentsDir, comp);

  // CSS
  const cssFile = path.join(compPath, `${comp}.css`);
  if (fs.existsSync(cssFile)) {
    cssBundle += fs.readFileSync(cssFile, "utf8") + "\n";
  }

  // JS
  const jsFile = path.join(compPath, `${comp}.js`);
  if (fs.existsSync(jsFile)) {
    jsBundle += `export * from '../components/${comp}/${comp}.js';\n`;
  }

  // Index entry
  const playgroundPath = `components/${comp}/playground.html`;
  indexComponentsArray.push({
    name: comp.charAt(0).toUpperCase() + comp.slice(1),
    description: `Reusable ${comp} component`,
    path: playgroundPath,
  });
});

// Write dist files
fs.writeFileSync(path.join(distDir, "ui-library.css"), cssBundle);
fs.writeFileSync(path.join(distDir, "ui-library.js"), jsBundle);

// Generate index.html from template
let templateHtml = fs.readFileSync(templateFile, "utf8");
const componentsJson = JSON.stringify(indexComponentsArray, null, 4);

// Replace literal placeholder {{COMPONENTS_ARRAY}}
templateHtml = templateHtml.replace(
  /\{\{\s*COMPONENTS_ARRAY\s*\}\}/g,
  componentsJson
);

fs.writeFileSync(outputFile, templateHtml);
console.log("Build completed! Dist files and index.html updated.");
