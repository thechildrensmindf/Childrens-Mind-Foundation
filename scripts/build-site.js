const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");
const files = [
  "index.html",
  "Lumi Colouring book.html",
  "Lumi Preview.html",
  "Gingerbread Colouring book.html",
  "contact-form-handler.js",
];
const directories = ["assets", "lumi-preview", "lumi-preview-banner", "second-book-preview", "second-book-preview-banner"];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

for (const directory of directories) {
  fs.cpSync(path.join(root, directory), path.join(output, directory), {
    recursive: true,
  });
}

fs.rmSync(path.join(output, "assets", "carousel", "Photos for Webiste Update"), {
  recursive: true,
  force: true,
});

fs.mkdirSync(path.join(output, "uploads"), { recursive: true });
fs.copyFileSync(
  path.join(root, "uploads", "Lumi.png"),
  path.join(output, "uploads", "Lumi.png"),
);

console.log(`Cloudflare site built in ${path.relative(root, output)}/`);
