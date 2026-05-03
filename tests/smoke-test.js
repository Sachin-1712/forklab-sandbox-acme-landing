const fs = require('fs');
const path = require('path');

function test(name, fn) {
  try {
    fn();
    console.log(`\x1b[32m✓\x1b[0m ${name}`);
  } catch (err) {
    console.error(`\x1b[31m✗\x1b[0m ${name}`);
    console.error(`  ${err.message}`);
    process.exit(1);
  }
}

console.log('\x1b[34m[Smoke Test] Starting verification...\x1b[0m');

test('public/index.html exists', () => {
  if (!fs.existsSync(path.join(__dirname, '../public/index.html'))) throw new Error('index.html missing');
});

test('public/styles.css exists', () => {
  if (!fs.existsSync(path.join(__dirname, '../public/styles.css'))) throw new Error('styles.css missing');
});

const indexContent = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');

test('index.html includes hero section', () => {
  if (!indexContent.includes('class="hero"') && !indexContent.includes('id="hero"')) {
    throw new Error('Hero section not found');
  }
});

test('index.html includes cta button', () => {
  if (!indexContent.includes('id="cta-button"')) {
    throw new Error('CTA button missing');
  }
});

const pkg = require('../package.json');
test('package.json includes start script', () => {
  if (!pkg.scripts || !pkg.scripts.start) throw new Error('Start script missing in package.json');
});

console.log('\x1b[32m\nAll smoke tests passed!\x1b[0m');
