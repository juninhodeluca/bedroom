const fs=require('fs'), vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8'),script=html.match(/<script>([\s\S]+)<\/script>/)[1];
const elements=new Map();const listeners={};const el=id=>{
 if(!elements.has(id))elements.set(id,{id,disabled:false,checked:id==='snap'||id==='grid',value:id==='step'?'5':id==='type'?'desk':'',style:{},classList:{toggle(){}},listeners:{},addEventListener(name,fn){this.listeners[name]=fn},setPointerCapture(){},releasePointerCapture(){},createSVGPoint(){return {x:0,y:0,matrixTransform(){return this}}},getScreenCTM(){return {inverse(){return {}}}}});
 return elements.get(id)
};
const sandbox={document:{getElementById:el,activeElement:null,addEventListener(name,fn){listeners[name]=fn}},window:{},structuredClone,console,innerWidth:1280,Date,setTimeout,URL,Blob};
vm.createContext(sandbox);vm.runInContext(script,sandbox);
const editor=sandbox.window.roomEditor, get=()=>editor.getState(), find=id=>get().find(o=>o.id===id);
async function test(){
const select=id=>el('itemList').listeners.click({target:{closest:()=>({dataset:{select:id}})}});
assert.equal(find('wardrobe').w,105);assert.equal(find('wardrobe').h,40);assert.equal(find('wardrobe').color,'#ffffff');
assert.equal(find('bunk').w,98);assert.equal(find('bunk').h,198);
assert.equal(find('deskL').w,150);assert.equal(find('deskL').h,120);assert.equal(find('deskL').d,40);assert.equal(find('deskL').d2,50);
assert.equal(find('deskL').angle,270);
assert.match(el('plan').innerHTML,/data-id="wardrobe"/);
assert.match(el('plan').innerHTML,/M-75 -60H75V-20H-25V60H-75Z/);
assert(!el('plan').innerHTML.includes('#bb986e'), 'old protruding bunk ladder removed');
assert(!el('status').textContent.includes('conflito'), 'initial layout must not overlap: desk fits in L recess');
fs.writeFileSync('planta-quarto.svg',editor.exportSvg());
select('wardrobe');el('rotate').onclick();assert.equal(find('wardrobe').angle,90);
el('undo').onclick();assert.equal(find('wardrobe').angle,0);
const parent={dataset:{id:'wardrobe'}};
el('plan').listeners.pointerdown({button:0,pointerType:'mouse',target:{closest:()=>parent},preventDefault(){},clientX:297.5,clientY:20,pointerId:1});
el('plan').listeners.pointermove({clientX:330,clientY:85,pointerId:1});el('plan').listeners.pointerup({pointerId:1});
assert.notEqual(find('wardrobe').x,297.5);assert.equal((find('wardrobe').x-52.5)%5,0);
el('undo').onclick();assert.equal(find('wardrobe').x,297.5);
// L desk has precise solid arms and an empty recess.
select('deskL');el('rotate').onclick();assert.equal(find('deskL').angle,0);
assert(el('status').textContent.includes('conflito'));
el('undo').onclick();assert.equal(find('deskL').angle,270);
assert(!el('status').textContent.includes('conflito'));
el('editW').value=30;el('editW').onchange();assert.equal(find('deskL').w,150);
el('type').value='deskL';el('add').onclick();assert.equal(get().filter(o=>o.type==='deskL').length,2);el('remove').onclick();assert.equal(get().filter(o=>o.type==='deskL').length,1);
el('reset').onclick();assert.equal(get().length,9);
assert.match(editor.exportSvg(),/635 por 275 cm/);
assert.match(editor.exportSvg(),/P1 · 80 cm/);assert.match(editor.exportSvg(),/P2 · 80 cm/);assert.match(editor.exportSvg(),/P3 · 75 cm/);
assert.match(editor.exportSvg(),/x="-2.4" y="80" width="4.8" height="80"/);
assert.match(editor.exportSvg(),/x="397.5" y="8" width="5" height="80"/);
assert.match(editor.exportSvg(),/x="500.5" y="-2.5" width="75" height="5"/);
assert.match(editor.exportSvg(),/105 × 40/);assert.match(editor.exportSvg(),/150 × 120 × 40\/50/);
await el('file').onchange({target:{files:[{text:async()=>JSON.stringify({version:1,objects:get()})}],value:'project.json'}});
assert.equal(get().length,9);
assert.equal(get().find(o=>o.type==='deskL').d,40);assert.equal(get().find(o=>o.type==='deskL').d2,50);
assert(!el('status').textContent.includes('conflito'));
console.log('PASS: dimensions, straight bunk ladder, L-desk geometry and collision detection, rotation, snapping, add/remove, undo/reset, JSON import and SVG export');
}
test().catch(e=>{console.error(e);process.exitCode=1});
