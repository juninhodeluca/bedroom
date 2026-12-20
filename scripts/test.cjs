const fs=require('fs'), vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8'),script=html.match(/<script>([\s\S]+)<\/script>/)[1];
const elements=new Map();const listeners={};const el=id=>{
 if(!elements.has(id))elements.set(id,{id,disabled:false,checked:id==='snap'||id==='grid',value:id==='step'?'5':id==='type'?'desk':'',style:{},classList:{toggle(){}},listeners:{},addEventListener(name,fn){this.listeners[name]=fn},setPointerCapture(){},releasePointerCapture(){},createSVGPoint(){return {x:0,y:0,matrixTransform(){return this}}},getScreenCTM(){return {inverse(){return {}}}}});
 return elements.get(id)
};
const sandbox={document:{getElementById:el,activeElement:null,addEventListener(name,fn){listeners[name]=fn}},window:{},structuredClone,console,innerWidth:1280,Date,setTimeout,URL,Blob};
vm.createContext(sandbox);vm.runInContext(script,sandbox);
const editor=sandbox.window.roomEditor, get=()=>editor.getState(), find=id=>get().find(o=>o.id===id);
assert.equal(find('wardrobe').w,105);assert.equal(find('wardrobe').h,40);assert.equal(find('wardrobe').color,'#ffffff');
assert.match(el('plan').innerHTML,/data-id="wardrobe"/);
fs.writeFileSync('planta-quarto.svg',editor.exportSvg());
el('rotate').onclick();assert.equal(find('wardrobe').angle,180);
el('undo').onclick();assert.equal(find('wardrobe').angle,90);
const parent={dataset:{id:'wardrobe'}};
el('plan').listeners.pointerdown({button:0,pointerType:'mouse',target:{closest:()=>parent},preventDefault(){},clientX:300,clientY:52.5,pointerId:1});
el('plan').listeners.pointermove({clientX:332,clientY:88.5,pointerId:1});el('plan').listeners.pointerup({pointerId:1});
assert.notEqual(find('wardrobe').x,300);assert.equal(find('wardrobe').x%5,0);
el('undo').onclick();assert.equal(find('wardrobe').x,300);
el('add').onclick();assert(get().some(o=>o.type==='desk'));el('remove').onclick();assert(!get().some(o=>o.type==='desk'));
el('reset').onclick();assert.equal(get().length,5);
assert.match(editor.exportSvg(),/105 × 40/);
console.log('PASS: model initialization, rotation, undo, simulated pointer drag + snapping, add, remove, reset, SVG export');
