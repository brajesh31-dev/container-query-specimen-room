export const initial=Object.freeze({a:200,b:240});
export function normalize(input,cap=540){
 if(!Number.isInteger(cap)||cap<240||cap>540)throw new RangeError('cap');
 for(const k of ['a','b'])if(!Number.isFinite(input[k]))throw new RangeError(k);
 const bound=n=>Math.max(160,Math.min(cap,Math.round(n)));
 return {a:bound(input.a),b:bound(input.b)};
}
export function specimen(width){
 if(!Number.isInteger(width)||width<160||width>540)throw new RangeError('width');
 const mode=width>=360?'gallery':width>=240?'study':'compact',inner=width-24;
 const art=mode==='compact'?inner:mode==='study'?84:120,gap=mode==='gallery'?16:10;
 return {width,mode,direction:mode==='compact'?'column':'row',art,copy:mode==='compact'?inner:inner-art-gap,gap,font:mode==='gallery'?23:18};
}
export function layout(input,cap=540){const x=normalize(input,cap);return {a:specimen(x.a),b:specimen(x.b)};}
export function commit(state,next){return {applied:Object.freeze({...next}),history:[...state.history,state.applied].slice(-32)};}
export function undo(state){return state.history.length?{applied:state.history.at(-1),history:state.history.slice(0,-1)}:state;}
