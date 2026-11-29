import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (file) => readFileSync(new URL(`../src/game/${file}`, import.meta.url), 'utf8');
const source = read('hud/MainActionMenuBarHud.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const scroll = read('ui/scroll.js');
const nodeStart = layout.indexOf('  intrinsic() {', layout.indexOf('pt = ('));
const nodeMethods = layout.slice(nodeStart, layout.indexOf('\n  paint() {', nodeStart));
const shrink = layout.slice(layout.indexOf('function $e('), layout.indexOf('\nvar R =', layout.indexOf('function $e(')));
const scrollStart = scroll.indexOf('  intrinsic() {');
const scrollLayout = scroll.slice(scrollStart, scroll.indexOf('\n  pinPad =', scrollStart));
const scrollNavigation = scroll.slice(scroll.indexOf('  scrollTo('), scroll.indexOf('\n  snapReveal('));
const labelStart = source.indexOf('  }, nt = ') + '  }, nt = '.length;
const labelFactory = `${source.slice(labelStart, source.indexOf('  }, rt = ', labelStart))}}`;

// Execute the production menu helpers, flex, scroll and label wrapper. Only the
// raster primitives and asset-backed Gem are replaced with measured containers.
function mount({ width = 568, height = 320, density = 2, scale = 0.7487, touch = true, short = true, open = false, notch = '' } = {}) {
  const unit = 1 / scale;
  const ui = { edge: 6 + (notch === 'left' ? 44 * unit : 0), edgeR: 6 + (notch === 'right' ? 44 * unit : 0), edgeTop: 6, dockBottom: 6, lootRight: 284 };
  const root = { k: scale * density, scene: { scale: { width: width * density, height: height * density } }, fs: () => 12 * density, dirty() {} };
  const context = { a: { touch, short }, _e: () => density, O: () => ui, T: { navy900: '#123' }, root, unit, w: { selfOpen: open, more: false, railOpen: false }, Ht: class {} };
  vm.runInNewContext(`
    ${shrink}
    const pt = (value) => value === undefined ? [0,0,0,0] : typeof value === 'number' ? [value,value,value,value] : value.length === 2 ? [...value,...value] : value;
    const displayList=new Set();
    class Node {
      constructor(root, lay = {}) { Object.assign(this,{root,lay:{...lay},kids:[],parent:null,x:0,y:0,w:0,h:0,mw:0,mh:0,shownV:true,c:{x:0,y:0,active:true,bringToTop(){}}}); displayList.add(this); }
      get k(){ return this.root.k; }
      get shown(){ return this.shownV; }
      set shown(value){ this.shownV=value; }
      add(node){ node.parent=this; this.kids.push(node); displayList.delete(node); return node; }
      detach(node){ this.kids.splice(this.kids.indexOf(node),1); node.parent=null; displayList.add(node); return node; }
      clear(){ for(const node of this.kids) node.destroy(); this.kids=[]; }
      destroy(){ this.destroyed=true; displayList.delete(this); for(const node of this.kids) node.destroy(); }
      placeY(y){ this.c.y=y*this.k; }
      paint(){}
      ${nodeMethods}
    }
    class Label extends Node {
      constructor(root,lay,style,lineHeight=1.2,max=2,text=''){ super(root,lay); Object.assign(this,{st:{...style},px:style.px,lineHeight,max,text,wrapW:0}); }
      setWrap(width){ this.wrapW=Math.max(0,Math.round(width)); }
      style(style){ Object.assign(this.st,style); }
      intrinsic(){ const natural=this.text.length*this.px*.58/this.k, rows=Math.min(this.max,this.wrapW?Math.ceil(natural/this.wrapW):1); return [this.wrapW?Math.min(natural,this.wrapW):natural,Math.max(1,rows)*this.px*this.lineHeight/this.k]; }
    }
    class SingleLabel extends Label {
      constructor(root,lay,style,text){ super(root,lay,style,1.2,1,text); }
    }
    class Gem extends Node {
      constructor(root,size){ super(root,{w:size,h:size}); this.size=size; }
      on(tap,tip){ this.tapFn=tap; this.tip=tip; return this; }
      onTap(tap){ this.tapFn=tap; return this; }
      caption(text){ this.captionText=text; this.lay.h=this.size; return this; }
      tip(){ return [this.captionText,'']; }
    }
    class Scroll extends Node {
      static edgeOf=null;
      constructor(root,lay,options){ super(root,lay); Object.assign(this,{axis:'y',contain:options.contain,gutter:options.gutter,content:new Node(root,options.content),pins:[],lists:new Set(),pos:0,max:0,bar:{},holding:false,springing:false,target:null}); }
      place(){}
      cull(){}
      set(value){ this.pos=value; }
      ${scrollLayout}
      ${scrollNavigation}
    }
    const e2=Scroll, v=(value)=>value<1?0:value;
    const D=Node, Ve=Node, E=SingleLabel, Ue=Gem, MenuLabel=Label, MenuScroll=Scroll;
    const i=(key)=>({'ui.menu.caption.more':'Thêm','ui.menu.more':'Thêm thao tác'}[key]??key);
    const it=new WeakMap(), rt={fit(){ throw Error('touch labels must retain their font size'); }};
    ${source.replace(/^import .*;\n/gm, '').replace(/^export .*;$/m, '')}
    const nt=(${labelFactory});
    const host=new Node(root,{w:290,h:290}), calls=[];
    const actions=['Tự động','Đả tọa','Ngự kiếm','Đột phá cảnh giới'].map((label,index)=>{
      const button=host.add(new Gem(root,44*unit)); button.id=index; button.caption(label); button.onTap(()=>calls.push(index)); return button;
    });
    const original=[...host.kids], before={...host.lay};
    const compact=mountCompactActions(root,host,[...actions],nt,(item,width)=>it.get(item)?.(width));
    const frame=compactLandscapeActions(root);
    if(compact) for(let pass=0;pass<4;pass++){host.measure();host.arrange(frame.x,frame.bottom-host.mh,host.mw,host.mh);}
    globalThis.result={host,actions,calls,frame,compact,original,before,Node,displayList};
  `, context);
  return { ...context.result, state: context.w, scale, density, ui, width, height };
}

function bounds(node, scale) {
  let x = 0, y = 0;
  for (let current = node; current; current = current.parent) { x += current.x; y += current.y; }
  return { x: x * scale, y: y * scale, w: node.w * scale, h: node.h * scale };
}

test('320px and 360px landscape replace the crowded arc with two separated 44px actions before the skill rail', () => {
  for (const [width, height] of [[568, 320], [740, 360], [740, 360.5]]) {
  for (const density of [1, 2, 3]) for (const scale of [0.65, 0.7487, 0.85, 1.1]) for (const notch of ['', 'left', 'right']) {
    const { host, actions, calls, frame, ui, state } = mount({ width, height, density, scale, notch });
    const visible = host.kids.filter((node) => node.shown);
    assert.equal(visible.length, 2, 'only Auto and More remain in the combat strip');
    const railLeft = width - ui.edgeR * scale - Math.max(ui.lootRight * scale, 200);
    const tiles = visible.map((tile) => ({ tile, button: tile.kids[0], label: tile.kids[1] }));
    for (const { button, label } of tiles) {
      const hit = bounds(button, scale), caption = bounds(label, scale);
      assert.ok(hit.w >= 44 - 1e-8 && hit.h >= 44 - 1e-8);
      assert.equal(button.tapMin, 44);
      assert.equal(button.halo, false);
      assert.ok(hit.x >= ui.edge * scale);
      assert.ok(hit.x + hit.w <= railLeft - 12 + 1e-8, 'combat hit ends before the reserved skill band');
      assert.ok(caption.x + caption.w <= railLeft - 12 + 1e-8, 'caption also ends before the skill band');
      assert.ok(caption.y + caption.h <= height - ui.dockBottom * scale - 56 + 1e-8, 'both labels stay above the bottom chat area');
      assert.ok(label.px / density >= 12);
    }
    const first = bounds(tiles[0].button, scale), second = bounds(tiles[1].button, scale);
    assert.ok(second.x - first.x - first.w >= 8 - 1e-8);
    assert.equal(frame.cellW * scale, 64);
    assert.ok(actions.slice(1).every((button) => button.parent?.shown === false && button.parent.parent === host), 'secondary actions remain hidden under their HUD owner');
    tiles[0].button.tapFn();
    assert.deepEqual([...calls], [0], 'the original Auto action remains intact');
    tiles[1].button.tapFn();
    assert.equal(state.selfOpen, true, 'More opens the secondary action tray');
  }
  }
});

test('collapsed combat actions leave the scene display list and are destroyed with their HUD', () => {
  const { host, actions, displayList } = mount();
  assert.ok(actions.every((action) => !displayList.has(action)), 'collapsed actions cannot render or receive input independently of the HUD');
  assert.ok(actions.every((action) => !action.destroyed), 'the original callbacks remain available when the tray opens');
  host.destroy();
  assert.ok(actions.every((action) => action.destroyed), 'unmounting a closed HUD destroys its secondary actions too');
  assert.ok(actions.every((action) => !displayList.has(action)));
});

test('the open native tray keeps meditation, ride and breakthrough reachable and preserves their actions', () => {
  for (const [width, height] of [[568, 320], [740, 360]]) {
  for (const density of [1, 2, 3]) for (const scale of [0.65, 0.7487, 0.85, 1.1]) {
    const { host, actions, calls, state } = mount({ width, height, density, scale, open: true });
    const tray = host.kids[2];
    assert.equal(tray.items.length, 3);
    assert.equal(tray.scroll.contain, true);
    assert.ok(tray.frame.x * scale >= 0);
    assert.ok((tray.frame.x + tray.frame.w) * scale <= width);
    assert.ok(tray.frame.y * scale >= 0);
    assert.ok((tray.frame.y + tray.frame.h) * scale <= height);
    for (const [index, item] of tray.items.entries()) {
      const button = item.kids[0], label = item.kids[1];
      assert.equal(button, actions[index + 1]);
      assert.ok(button.w * scale >= 44 - 1e-8 && button.h * scale >= 44 - 1e-8);
      assert.equal(button.tapMin, 44);
      assert.ok(label.px / density >= 12);
      tray.scroll.reveal(item);
      const y = item.y + item.parent.y - tray.scroll.pos;
      assert.ok(y >= -1e-8 && y + item.h <= tray.scroll.h + 1e-8);
      state.selfOpen = true;
      button.tapFn();
      assert.equal(calls.at(-1), index + 1);
      assert.equal(state.selfOpen, false, 'the selected action closes its tray');
    }
  }
  }
});

test('portrait, taller landscape and pointer layouts retain their original action host', () => {
  for (const options of [{ width: 390, height: 844, short: false }, { width: 740, height: 361 }, { width: 844, height: 390 }, { width: 915, height: 412 }, { touch: false }]) {
    const { compact, frame, host, original, before } = mount(options);
    assert.equal(compact, false);
    assert.equal(frame, null);
    assert.deepEqual(host.lay, before);
    assert.equal(host.kids.length, 4);
    host.kids.forEach((button, index) => assert.equal(button, original[index]));
  }
  assert.match(source, /if \(!mountCompactActions\(V, p2, \[\.\.\.p2\.kids\], nt,/);
  assert.match(source, /const compact = compactLandscapeActions\(V\)/);
});
