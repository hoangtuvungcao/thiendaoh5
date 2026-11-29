import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = path => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const parts = source('shared/parts.v2.js');
const textSource = source('ui/canvasFlexLayoutNode.js');
const wrap = parts.slice(parts.indexOf('function L('), parts.indexOf('var R=class'));
const fullWidth = parts.slice(parts.search(/fullW\(\)\s*\{/), parts.indexOf('subPx=0;'));
const fit = parts.slice(parts.search(/fitSub\(\)\s*\{/), parts.indexOf('set num('));
const fontContext = textSource.slice(textSource.indexOf('  fontCtx('), textSource.indexOf('\n  flushPend(', textSource.indexOf('  fontCtx(')));

const subtitle = 'Thanh máu Yêu Vương, kẻ địch ở đầu màn';
const thresholdWidth = 227.83901123046732;

// Chrome measurements from the game's M PLUS Rounded 1c font. Text.css rounds
// fractional font sizes to tenths; these adjacent sizes cross the wrap boundary.
const measuredWidths = new Map([[11.7, 226.27027893066406], [11.8, 228.3890380859375]]);

function fixture() {
  const game = {}, sharedContexts = new WeakMap();
  const context = { J: sharedContexts, D: () => true };
  vm.runInNewContext(`${wrap}\nglobalThis.RowMethods = class { ${fullWidth} ${fit} };\nglobalThis.TextMethods = class { ${fontContext} };`, context);
  const root = { bad: false, dirty() { this.bad = true; } };
  const canvasContext = {
    px: 11.8,
    get font() { return `${this.px}px "M PLUS Rounded 1c"`; },
    set font(value) { this.px = Number(value.match(/([\d.]+)px/)[1]); },
    measureText(text) {
      const width = measuredWidths.get(this.px) ?? measuredWidths.get(11.8) * this.px / 11.8;
      return { width: width * text.length / subtitle.length };
    },
  };
  sharedContexts.set(game, {
    context: canvasContext,
    canvas: {},
    style: {
      setStyle(style) { this.fontSize = style.fontSize; },
      syncFont(canvas, context) { context.px = Number.parseFloat(this.fontSize); },
    },
  });
  class Text {
    constructor(text, px) {
      this.full = text; this.st = { px, weight: 400 }; this.shown = true;
      this.c = { active: true }; this.scene = { game }; this.k = 1; this.lay = {};
      this.w = thresholdWidth; this.measure();
    }
    get text() { return this.full; }
    set text(value) { if (value !== this.full) { this.full = value; this.measure(); root.dirty(); } }
    get fontPx() { return this.st.px; }
    get textStyle() { return this.st; }
    css(style) { return { metrics: {}, fontStyle: '400', fontFamily: '"M PLUS Rounded 1c"', fontSize: `${Math.round(style.px * 10) / 10}px` }; }
    style(style) { if (Object.entries(style).some(([key, value]) => this.st[key] !== value)) { Object.assign(this.st, style); this.measure(); root.dirty(); } }
    measure() {
      this.mw = Math.max(...this.text.split('\n').map(line => this.fontCtx().measureText(line).width));
      this.mh = this.text.split('\n').length * this.fontPx;
    }
  }
  Text.prototype.fontCtx = context.TextMethods.prototype.fontCtx;
  const row = new context.RowMethods();
  row.root = root; row.lay = {}; row.subPx = 0; row.subSrc = ''; row.subSet = '';
  row.titleSrc = ''; row.titleSet = ''; row.title = new Text('Thẻ máu mục tiêu', 14.3);
  row.sub = new Text(subtitle, 11.8);
  const titleBox = row.title.parent = row.sub.parent = { mw: 0 };
  row.measure = () => {
    row.title.measure(); row.sub.measure();
    titleBox.mw = Math.max(row.title.mw, row.sub.mw);
    row.mw = row.lay.w ?? 107 + titleBox.mw;
  };
  return { row, root, canvasContext };
}

function fitRepeatedly(row, root, count = 32) {
  const samples = [];
  for (let index = 0; index < count; index++) {
    root.bad = false; row.fitSub();
    samples.push({ px: row.sub.fontPx, text: row.sub.text, dirty: root.bad });
  }
  return samples;
}

test('settings subtitles settle when fractional font sizes cross a wrap threshold', () => {
  const { row, root } = fixture();
  const samples = fitRepeatedly(row, root);
  const settled = samples.slice(-8);
  assert.ok(settled.every(sample => !sample.dirty), 'the fixed-width subtitle must stop scheduling layouts');
  assert.equal(new Set(settled.map(sample => JSON.stringify(sample))).size, 1, 'font size and line count remain stable');
  assert.ok(row.sub.fontPx < 11.8, 'the subtitle still shrinks to fit');
});

test('pair column measurements do not depend on the subtitle font from the previous layout', () => {
  const { row, root } = fixture();
  const originalWidth = row.fullW();
  row.fitSub();
  assert.ok(Math.abs(row.fullW() - originalWidth) < 1e-8, 'natural width uses the original font size');
  fitRepeatedly(row, root);
  assert.ok(Math.abs(row.fullW() - originalWidth) < 1e-8);
});

test('pair column measurements use externally updated multiline subtitles immediately', () => {
  const { row, root } = fixture();
  row.sub.w = 80;
  fitRepeatedly(row, root);
  row.sub.text = 'Mới\nhai dòng';
  const expected = 107 + Math.max(
    row.title.fontCtx().measureText(row.title.text).width,
    row.sub.fontCtx({ ...row.sub.textStyle, px: 11.8 }).measureText('Mới hai dòng').width,
  );
  assert.ok(Math.abs(row.fullW() - expected) < 1e-8, 'an external newline is distinct from the previous automatic wrap');
});

test('settings subtitles restore their font and preserve updated text as the available width changes', () => {
  const { row, root } = fixture();
  fitRepeatedly(row, root);
  row.sub.w = 500;
  fitRepeatedly(row, root);
  assert.equal(row.sub.fontPx, 11.8);
  assert.equal(row.sub.text, subtitle);

  row.sub.w = 80;
  fitRepeatedly(row, root);
  assert.ok(row.sub.text.includes('\n'), 'a narrow row wraps its subtitle');
  row.sub.text = 'Ngắn';
  fitRepeatedly(row, root);
  assert.equal(row.sub.text, 'Ngắn');
  assert.equal(row.sub.fontPx, 11.8);

  row.sub.text = subtitle;
  row.sub.w = 80;
  fitRepeatedly(row, root);
  row.sub.text = 'Mô tả mới\ncó hai dòng';
  row.sub.w = 500;
  fitRepeatedly(row, root);
  assert.equal(row.sub.text, 'Mô tả mới\ncó hai dòng', 'explicit subtitle updates never restore an old wrapped value');
});

test('text font measurements can request the baseline size without changing the visible style', () => {
  const { row } = fixture();
  row.sub.style({ px: 10.03 });
  const measured = row.sub.fontCtx({ ...row.sub.textStyle, px: 11.8 }).measureText(subtitle).width;
  assert.equal(measured, measuredWidths.get(11.8));
  assert.equal(row.sub.fontPx, 10.03);
  assert.equal(row.sub.fontCtx().measureText(subtitle).width, measuredWidths.get(11.8) * 10 / 11.8);
});

test('baseline font measurements also work before cached font metrics are available', () => {
  const { row, canvasContext } = fixture();
  row.sub.style({ px: 10.03 });
  const css = row.sub.css;
  row.sub.css = style => ({ ...css(style), metrics: undefined });
  row.sub.t = { canvas: {}, context: canvasContext, style: {
    syncFont(canvas, context) { context.px = Math.round(row.sub.fontPx * 10) / 10; },
  } };
  const measured = row.sub.fontCtx({ ...row.sub.textStyle, px: 11.8 }).measureText(subtitle).width;
  assert.equal(measured, measuredWidths.get(11.8));
  assert.equal(row.sub.fontPx, 10.03);
  assert.equal(row.sub.fontCtx().measureText(subtitle).width, measuredWidths.get(11.8) * 10 / 11.8);
});
