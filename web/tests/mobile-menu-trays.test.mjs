import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const menuSource = read('hud/MainActionMenuBarHud.js');
const nodeSource = read('ui/canvasFlexLayoutNode.js');
const scrollSource = read('ui/scroll.js');
const nodeStart = nodeSource.indexOf('  intrinsic() {', nodeSource.indexOf('pt = ('));
const nodeMethods = nodeSource.slice(nodeStart, nodeSource.indexOf('\n  paint() {', nodeStart));
const shrink = nodeSource.slice(nodeSource.indexOf('function $e('), nodeSource.indexOf('\nvar R =', nodeSource.indexOf('function $e(')));
const scrollStart = scrollSource.indexOf('  intrinsic() {');
const scrollLayout = scrollSource.slice(scrollStart, scrollSource.indexOf('\n  pinPad =', scrollStart));
const scrollNavigation = scrollSource.slice(scrollSource.indexOf('  scrollTo('), scrollSource.indexOf('\n  snapReveal('));
const traySource = menuSource.slice(menuSource.indexOf('function menuTrayAnchor('), menuSource.indexOf('\nfunction F('));
const labelStart = menuSource.indexOf('  }, nt = ') + '  }, nt = '.length;
const labelFactory = `${menuSource.slice(labelStart, menuSource.indexOf('  }, rt = ', labelStart))}}`;

// Use the real flex and Scroll layout/navigation methods. Rendering containers and
// font measurement are the only stand-ins; no Phaser renderer is needed here.
function harness(width, height, { scale = 0.9, density = 3, touch = true, notch = 'right', count = 41, side = 'below' } = {}) {
  const unit = 1 / scale, portrait = height > width;
  const insets = { l: notch === 'left' ? 44 : 0, r: notch === 'right' ? 44 : 0, t: portrait ? 34 : 0, b: 21 };
  const ui = { edge: 6 + insets.l * unit, edgeR: 6 + insets.r * unit, edgeTop: 6 + insets.t * unit, dockBottom: 6 + insets.b * unit };
  const root = { k: scale * density, scene: { scale: { width: width * density, height: height * density } }, fs: () => 9.5 * scale * density, dirty() {} };
  const context = { a: { touch }, _e: () => density, O: () => ui, T: { navy900: '#000' }, root, unit, count, side, Ht: class {} };
  vm.runInNewContext(`${shrink}
    class Node {
      constructor(root, lay = {}) { Object.assign(this, {root, lay, kids: [], parent: null, x:0, y:0, w:0, h:0, mw:0, mh:0, shownV:true, c:{x:0,y:0,active:true,bringToTop(){}}}); }
      get k() { return this.root.k; }
      add(node) { node.parent=this; this.kids.push(node); return node; }
      detach(node) { this.kids.splice(this.kids.indexOf(node),1); node.parent=null; return node; }
      clear() { for (const node of this.kids) node.destroy(); this.kids=[]; }
      destroy() { this.destroyed=true; for (const node of this.kids) node.destroy(); }
      placeY(y) { this.c.y=y*this.k; }
      paint() {}
      ${nodeMethods}
    }
    const pt = (pad) => pad === undefined ? [0,0,0,0] : typeof pad === 'number' ? [pad,pad,pad,pad] : pad.length === 2 ? [pad[0],pad[1],pad[0],pad[1]] : pad;
    class Label extends Node {
      constructor(root,lay,style,lineHeight=1.2,max=2,text='') { super(root,lay); Object.assign(this,{px:style.px,lineHeight,max,text,wrapW:0}); }
      setWrap(width) { this.wrapW=Math.max(0,Math.round(width)); }
      intrinsic() {
        const natural=this.text.length*this.px*.58/this.k;
        const rows=Math.min(this.max,this.wrapW?Math.ceil(natural/this.wrapW):1);
        return [this.wrapW?Math.min(natural,this.wrapW):natural,Math.max(1,rows)*this.px*this.lineHeight/this.k];
      }
    }
    class SingleLabel extends Label {
      constructor(root,lay,style,text) { super(root,lay,style,1.2,1,text); }
    }
    class Scroll extends Node {
      static edgeOf=null;
      constructor(root,lay,options) {
        super(root,lay); Object.assign(this,{axis:'y',contain:options.contain,gutter:options.gutter,content:new Node(root,options.content),pins:[],lists:new Set(),pos:0,max:0,bar:{},holding:false,springing:false,target:null});
      }
      place() {}
      cull() {}
      set(value) { this.pos=value; }
      ${scrollLayout}
      ${scrollNavigation}
    }
    const e2=Scroll, v=(value)=>value<1?0:value;
    const D=Node, Ve=Node, MenuScroll=Scroll, MenuLabel=Label, E=SingleLabel;
    const it=new WeakMap(), rt={calls:0,fit(){this.calls++;}};
    ${traySource}
    const nt=(${labelFactory});
    const buttons=[], items=[];
    for(let index=0;index<count;index++) {
      const size=Math.max(52,44*unit), button=new Node(root,{w:size,h:size,shrink:0});
      Object.assign(button,{size,id:index,captionText:index%2?'Một nhãn tính năng dài cần xuống dòng':'Túi đồ',caption(text){this.captionText=text;this.lay.h=this.size;return this;},tip(){return ['Tính năng',''];},act(){return this.id;}});
      buttons.push(button); items.push(nt(root,button));
    }
    root.top=new Node(root);
    const parent=root.top.add(new Node(root,{w:120*unit,h:76*unit}));
    Object.assign(parent,{x:(side==='left'?${width}-66:${width}-180)*unit,y:(side==='above'?${height}-120:side==='left'?${height}*.4:48)*unit,w:120*unit,h:76*unit});
    const tray=parent.add(makeTouchMenuTray(root,items,{side,align:side==='above'?'start':'end',maxCols:side==='left'?4:side==='above'?5:7,iconSize:Math.max(52,44*unit),fit:(item,width)=>it.get(item)?.(width)}));
    tray.measure();tray.arrange();
    globalThis.result={root,parent,tray,items,buttons,nt,rt,Node,Label};
  `, context);
  return { ...context.result, scale, density, insets, ui, width, height, context };
}

function assertBounds(state) {
  const { tray, scale, width, height, insets } = state;
  const { x, y, w, h } = tray.frame;
  assert.ok(x * scale >= insets.l, 'the panel stays past the left notch');
  assert.ok((x + w) * scale <= width - insets.r + 1e-8, 'the panel stays before the right notch');
  assert.ok(y * scale >= insets.t, 'the panel stays below the status area');
  assert.ok((y + h) * scale <= height - insets.b + 1e-8, 'the panel stays above the home indicator');
}

for (const [width, height] of [[915, 412], [740, 360], [390, 844]]) {
  test(`all expanded touch tray actions fit and remain reachable at ${width} × ${height}`, () => {
    for (const scale of [0.65, 0.85, 0.9]) {
      for (const density of [2, 3]) {
        for (const notch of ['left', 'right']) {
          for (const side of ['below', 'above', 'left']) {
            const state = harness(width, height, { scale, density, notch, side });
            const { tray, items, buttons } = state;
            assertBounds(state);
            assert.equal(tray.scroll.contain, true);
            assert.ok(tray.scroll.max > 0, 'a large action catalog scrolls inside the panel');
            assert.equal(items.length, 41, 'no overflow action is dropped');
            assert.ok(tray.frame.cols >= 1);
            assert.ok(tray.frame.cellW * scale >= 44 - 1e-8);
            assert.ok(tray.frame.gap * scale >= 6 - 1e-8);
            for (const [index, item] of items.entries()) {
              const button = buttons[index], label = item.kids[1];
              assert.ok(button.w * scale >= 44 - 1e-8 && button.h * scale >= 44 - 1e-8);
              assert.equal(button.tapMin, 44);
              assert.ok(label.px / density >= 12, 'an external label retains its CSS font size');
              assert.equal(label.max, 2);
              assert.ok(label.mw <= tray.frame.cellW, 'wrapped labels cannot cross the next tile');
              tray.scroll.reveal(item);
              const top = item.y + item.parent.y - tray.scroll.pos;
              assert.ok(top >= -1e-8 && top + item.h <= tray.scroll.h + 1e-8, 'every individual action can be fully revealed');
              assert.equal(button.act(), index, 'the original action remains available');
            }
          }
        }
      }
    }
  });
}

test('a long expanded-menu label wraps without shrinking other touch labels', () => {
  const state = harness(740, 360, { count: 3 });
  assert.equal(state.rt.calls, 0, 'touch labels bypass group fitting');
  const regular = state.items[0].kids[1], long = state.items[1].kids[1];
  assert.equal(regular.px, long.px);
  assert.equal(regular.px / state.density, 12);
  assert.equal(long.max, 2);
  assert.ok(long.h > regular.px / state.root.k, 'the second label line has reserved layout space');
});

test('resizing a touch tray preserves each action while regrouping its columns', () => {
  const state = harness(390, 844, { side: 'left', notch: 'left' });
  const before = state.tray.frame.cols;
  state.root.scene.scale.width = 915 * state.density;
  state.root.scene.scale.height = 412 * state.density;
  state.parent.x = (915 - 66) / state.scale;
  state.parent.y = 100 / state.scale;
  state.tray.measure();
  state.tray.arrange();
  assert.ok(state.tray.frame.cols > before);
  assert.equal(new Set(state.tray.scroll.content.kids.flatMap((row) => Array.from(row.kids))).size, 41);
  assert.ok(state.items.every((item) => !item.destroyed && item.parent));
  assert.ok(state.buttons.every((button, index) => !button.destroyed && button.act() === index));
});

test('desktop external menu labels retain their original group fitter', () => {
  const state = harness(915, 412, { touch: false, count: 3 });
  assert.ok(state.rt.calls > 0);
  assert.ok(state.items.every((item) => item.kids[1].max === 1));
});
