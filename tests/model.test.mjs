import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,normalize,specimen,layout,commit,undo} from '../site/model.mjs';
test('exhaustive width oracle and every pair independence',()=>{
 const rows=[{from:160,to:239,mode:'compact',direction:'column',art:null,gap:10,font:18},{from:240,to:359,mode:'study',direction:'row',art:84,gap:10,font:18},{from:360,to:540,mode:'gallery',direction:'row',art:120,gap:16,font:23}];
 function oracle(w){let r=rows.find(q=>q.from<=w&&w<=q.to),space=Array(w).fill(0).slice(12,-12).length;let a=r.art??space;let copy=r.direction==='column'?space:space-a-r.gap;return {width:w,mode:r.mode,direction:r.direction,art:a,copy,gap:r.gap,font:r.font};}
 const expected=Array.from({length:381},(_,i)=>oracle(i+160));for(let w=160;w<=540;w++)assert.deepEqual(specimen(w),expected[w-160]);
 for(let a=160;a<=540;a++)for(let b=160;b<=540;b++){let x=layout({a,b});assert.deepEqual(x.a,expected[a-160]);assert.deepEqual(x.b,expected[b-160]);}
 assert.equal(expected.length,381);
});
test('exact boundaries and measured card dimensions',()=>{assert.deepEqual(layout(initial),{a:{width:200,mode:'compact',direction:'column',art:176,copy:176,gap:10,font:18},b:{width:240,mode:'study',direction:'row',art:84,copy:122,gap:10,font:18}});assert.equal(specimen(239).mode,'compact');assert.equal(specimen(240).mode,'study');assert.equal(specimen(359).mode,'study');assert.equal(specimen(360).mode,'gallery');assert.equal(specimen(360).copy,200);assert.throws(()=>specimen(159));assert.throws(()=>specimen(541));});
test('independent nearest bounded choices, cap validation',()=>{for(const cap of [240,288,360,480,540])for(const a of [-1,159,160,239.5,360.3,541])for(const b of [160,179.2,239,240,359,999]){const nearest=n=>Array.from({length:cap-159},(_,i)=>i+160).reduce((best,v)=>Math.abs(v-n)<=Math.abs(best-n)?v:best,160);assert.deepEqual(normalize({a,b},cap),{a:nearest(a),b:nearest(b)});}assert.throws(()=>normalize({a:NaN,b:240}));assert.throws(()=>normalize(initial,239));});
test('immutable pair history, cap does not rewrite applied',()=>{let s={applied:initial,history:[]};for(let i=0;i<40;i++)s=commit(s,{a:240+i,b:380+i});assert.equal(s.history.length,32);assert.ok(Object.isFrozen(s.applied));assert.deepEqual(normalize(s.applied,240),{a:240,b:240});assert.deepEqual(s.applied,{a:279,b:419});for(let i=38;i>=7;i--){s=undo(s);assert.deepEqual(s.applied,{a:240+i,b:380+i});}assert.equal(s.history.length,0);assert.equal(undo(s),s);});
