// Design guard: keeps the UI on the design system in DESIGN.md.
//   node --test eval/design.test.js
// Fails on: colour literals outside TOKENS, looping animations, native title
// tooltips, font sizes that ignore the text-size setting, missing tokens in a
// theme, and @version / VERSION drift.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'x-vibe-scroll.user.js'), 'utf8');
const cssStart = src.indexOf('  const CSS = `');
const css = src.slice(cssStart, src.indexOf('\n  }`;', cssStart));
const components = css.slice(css.indexOf('/* tokens:end */'));
const colour = /#[0-9a-fA-F]{3,8}\b|rgba?\(\s*\d|hsla?\(\s*\d/;
const lines = (text, re) => text.split('\n').filter((l) => re.test(l));

test('CSS has one token block, generated from TOKENS', () => {
  assert.ok(cssStart > 0, 'CSS template found');
  assert.ok(css.includes('/* tokens:start'), 'tokens:start marker');
  assert.ok(css.includes('/* tokens:end */'), 'tokens:end marker');
  const block = css.slice(css.indexOf('/* tokens:start'), css.indexOf('/* tokens:end */'));
  assert.deepStrictEqual(lines(block, colour), [], 'token block holds no literals: values live in TOKENS');
});

test('no colour literals in component CSS (use var(--token))', () => {
  assert.deepStrictEqual(lines(components, colour), []);
});

test('comments drawer paints from TOKENS too', () => {
  const a = src.indexOf('function paintDrawer()');
  const body = src.slice(a, src.indexOf('\n  }\n', a));
  assert.deepStrictEqual(lines(body, colour), []);
});

test('every theme and look overrides only known tokens', () => {
  const a = src.indexOf('  const TOKENS = {');
  const TOKENS = new Function(`${src.slice(a, src.indexOf('\n  };\n', a) + 5)}; return TOKENS;`)();
  const known = new Set([...Object.keys(TOKENS.base), ...Object.keys(TOKENS.dark)]);
  const optional = new Set(['seg-bg', 'seg-thumb', 'seg-on', 'menu', 'tip-bg', 'keycap', 'tag-bg']); // fallbacks in component CSS
  for (const name of ['light', 'minimal', 'minimalBar']) {
    for (const k of Object.keys(TOKENS[name])) assert.ok(known.has(k) || optional.has(k), `${name}.${k} is not a dark/base token`);
  }
  for (const k of ['card', 'fg', 'muted', 'line', 'hover', 'press', 'shadow', 'glass']) {
    assert.ok(TOKENS.light[k] && TOKENS.minimal[k], `light and minimal define ${k}`);
  }
  for (const k of optional) assert.ok(components.includes(`var(--${k}, `), `--${k} has a fallback where used`);
});

test('no looping animations', () => {
  assert.deepStrictEqual(lines(css, /\binfinite\b|animation-iteration-count/), []);
});

test('no native title tooltips (use data-tip)', () => {
  assert.deepStrictEqual(lines(src, /['"]title['"]\s*:|\.title\s*=|setAttribute\(\s*['"]title['"]/), []);
});

test('font sizes follow the text-size setting (--ts)', () => {
  const bad = lines(components, /font-size:/).filter((l) => !/font-size:\s*calc\([^;]*var\(--ts/.test(l));
  assert.deepStrictEqual(bad, []);
});

test('@version matches VERSION', () => {
  const header = src.match(/@version\s+(\S+)/)[1];
  const constant = src.match(/const VERSION = '([^']+)'/)[1];
  assert.strictEqual(constant, header);
});

test('hidden X overlay blocks its descendants too (React Native Web sets pointer-events on children)', () => {
  const guard = src.match(/const GUARD = '(.*?)';\n/)?.[1] ?? '';
  assert.match(guard, /container-"\] \*/, 'GUARD must cover descendants');
  assert.match(guard, /pointer-events: none !important/);
  assert.match(guard, /visibility: hidden !important/);
});
