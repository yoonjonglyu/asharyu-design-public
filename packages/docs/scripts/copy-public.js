const fs = require('fs');
const path = require('path');

const publicDir = path.resolve(__dirname, '../public');
const distDir = path.resolve(__dirname, '../dist');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const files = ['ink.svg', 'ridge.svg', 'reeds.svg', 'robots.txt', 'sitemap.xml',
  'registry/still-hero.json', 'registry/clear-pricing.json', 'registry/registry.json', 'registry/llms.txt',
  'blocks/style.css', 'blocks/images/still-hero.jpg', 'blocks/images/clear-pricing.jpg'];
fs.mkdirSync(path.join(distDir, 'registry'), { recursive: true });
fs.mkdirSync(path.join(distDir, 'blocks', 'images'), { recursive: true });
files.forEach(file => {
  const srcPath = path.join(publicDir, file);
  const destPath = path.join(distDir, file);

  if (fs.lstatSync(srcPath).isFile()) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`[copy-public] Copied: ${file} -> dist/${file}`);
  } else {
    throw new Error('Expected public file ' + file);
  }
});

// Publish the self-contained, exact material stylesheet from the token build.
const themeSource=path.resolve(__dirname, '../../design-token/dist/themes.css');
fs.mkdirSync(path.join(distDir, 'themes'), { recursive: true });
fs.copyFileSync(themeSource, path.join(distDir, 'themes', 'materials.css'));
console.log('[copy-public] Shared material CSS published to dist/themes/materials.css');

fs.copyFileSync(path.join(distDir, 'index.html'), path.join(distDir, 'blocks', 'index.html'));
console.log('[copy-public] Integrated /blocks/ entry generated.');
fs.mkdirSync(path.join(distDir, 'ai-command'), { recursive: true });
fs.copyFileSync(path.join(distDir,'index.html'),path.join(distDir,'ai-command','index.html'));
console.log('[copy-public] AI Command public teaser entry generated.');

const vercelJsonPath = path.resolve(__dirname, '../vercel.json');
if (fs.existsSync(vercelJsonPath)) {
  fs.copyFileSync(vercelJsonPath, path.join(distDir, 'vercel.json'));
  console.log('[copy-public] Copied: vercel.json -> dist/vercel.json');
}

console.log('[copy-public] All public assets successfully copied to dist.');
