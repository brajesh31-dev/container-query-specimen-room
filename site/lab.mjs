import {initial,normalize,layout,commit,undo} from './model.mjs';
const by=id=>document.getElementById(id),stage=by('stage'),keys=['a','b'];
let state={applied:initial,history:[]},draft=initial;
function cap(){return Math.max(240,Math.min(540,stage.clientWidth));}
function summary(x){return x.a+' / '+x.b+' px';}
function inspect(){
 const predicted=layout(draft,cap());
 for(const k of keys){
   const container=by('frame-'+k),card=by('card-'+k),art=by('art-'+k),copy=by('copy-'+k),style=getComputedStyle(card),x=predicted[k],r=container.getBoundingClientRect(),a=art.getBoundingClientRect(),c=copy.getBoundingClientRect();
   const mode=style.getPropertyValue('--specimen-mode').trim(),direction=style.flexDirection,actualGap=parseFloat(style.gap),font=parseFloat(getComputedStyle(by('title-'+k)).fontSize);
   const aligned=direction==='row'?Math.abs(c.x-a.right-actualGap)<.2:Math.abs(c.y-a.bottom-actualGap)<.2;
   const match=Math.abs(r.width-x.width)<.2&&mode===x.mode&&direction===x.direction&&Math.abs(a.width-x.art)<.2&&Math.abs(c.width-x.copy)<.2&&actualGap===x.gap&&font===x.font&&aligned;
   by('size-'+k).textContent=Math.round(r.width)+' px';by('mode-'+k).textContent=mode;by('model-'+k).textContent=x.mode;
   by('geometry-'+k).textContent=Math.round(a.width)+' / '+Math.round(c.width)+' px · '+direction+' / '+actualGap+' gap / '+font+' title';
   by('match-'+k).textContent=match?'Matches model':'Inspect difference';
 }
 by('applied').textContent=summary(state.applied);by('history').textContent=String(state.history.length);by('undo').disabled=!state.history.length;
}
function render(input){
 draft=normalize(input,cap());
 for(const k of keys){by(k).value=String(draft[k]);by(k).max=String(cap());by('frame-'+k).style.width=draft[k]+'px';}
 by('cap').textContent=String(cap());inspect();
}
function action(message){by('status').textContent=message;}
for(const k of keys)by(k).addEventListener('input',()=>{render({...draft,[k]:by(k).valueAsNumber});action('Draft revised. Applied record unchanged.');});
by('apply').addEventListener('click',()=>{state=commit(state,draft);inspect();action('Applied both specimen widths.');});
by('restore').addEventListener('click',()=>{render(state.applied);action('Applied recipe restored within available room.');});
by('undo').addEventListener('click',()=>{state=undo(state);render(state.applied);action('Previous applied recipe restored.');});
by('reset').addEventListener('click',()=>{state={applied:initial,history:[]};render(initial);action('Original two widths restored.');});
new ResizeObserver(()=>render(draft)).observe(stage);
render(initial);
