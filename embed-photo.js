// Create my-portrait.js beside index.html, embedding your chosen photo locally.
// Usage: node embed-photo.js portrait-photo.jpg
const fs = require('fs');
const path = require('path');
const file = process.argv[2];
if (!file || !fs.existsSync(file)) {
  console.error('Usage: node embed-photo.js <photo.jpg|photo.png|photo.webp>');
  process.exit(1);
}
const ext = path.extname(file).slice(1).toLowerCase().replace('jpg', 'jpeg');
if (!['jpeg', 'png', 'webp', 'gif'].includes(ext)) {
  console.error('Use a JPG, PNG, WEBP, or GIF image.');
  process.exit(1);
}
const data = fs.readFileSync(file).toString('base64');
const out = path.join(__dirname, 'my-portrait.js');
fs.writeFileSync(out,
  '// Private portrait data generated locally. Keep this file beside index.html.\n' +
  'window.PORTRAIT_SETTINGS = {};\n' +
  `window.PORTRAIT_SRC = "data:image/${ext};base64,${data}";\n`
);
console.log('Created my-portrait.js beside index.html');
