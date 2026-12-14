// Exact probabilities for illustrative distributions. Both inequalities are distribution-free.
export const examples = Object.freeze({
  threePoint: {label:'Discrete: X ∈ {0, 2, 6}', mean:2, variance:4, type:'discrete'},
  uniform: {label:'Continuous: Uniform(0, 6)', mean:3, variance:3, type:'continuous'},
  exponential: {label:'Continuous: Exponential(rate = 1/2)', mean:2, variance:4, type:'continuous'},
});
function validate(value,name){if(!Number.isFinite(value)||value<=0)throw new RangeError(`${name} must be a positive finite number.`);}
export function distributionTail(key, threshold, kind='markov') {
  validate(threshold,'Threshold');
  if(!Object.hasOwn(examples,key))throw new RangeError('Unknown distribution.');
  if(kind!=='markov'&&kind!=='chebyshev')throw new RangeError('Unknown inequality.');
  const {mean,variance}=examples[key];
  const indicator=x=>kind==='markov'?x>=threshold:Math.abs(x-mean)>=threshold;
  if(key==='threePoint'){
    // P(X=0)=1/3, P(X=2)=1/2, P(X=6)=1/6; E[X]=2, Var(X)=4.
    return [[0,1/3],[2,1/2],[6,1/6]].reduce((sum,[x,p])=>sum+(indicator(x)?p:0),0);
  }
  if(key==='uniform'){
    if(kind==='markov')return Math.max(0,Math.min(1,(6-threshold)/6));
    // X ~ U[0,6]; |X-3| >= t occupies both tails of length (3-t).
    return Math.max(0,1-threshold/3);
  }
  if(kind==='markov')return Math.exp(-threshold/2);
  // X ~ Exp(1/2); P(|X-2|>=t)=P(X<=2-t)+P(X>=2+t).
  return (threshold<2?1-Math.exp(-(2-threshold)/2):0)+Math.exp(-(2+threshold)/2);
}
export function inequalityComparison(key, threshold, kind='markov'){
  const item=examples[key];if(!item)throw new RangeError('Unknown distribution.');
  const probability=distributionTail(key,threshold,kind);
  const rawBound=kind==='markov'?item.mean/threshold:item.variance/(threshold*threshold);
  return {key,kind,threshold,mean:item.mean,variance:item.variance,probability,rawBound,bound:Math.min(1,rawBound),holds:probability<=rawBound+1e-12};
}
export function inequalityCurve(key,kind='markov',start=0.25,end=10,points=80){
  validate(start,'Start');validate(end,'End');
  if(end<=start||!Number.isInteger(points)||points<2||points>500)throw new RangeError('Invalid curve settings.');
  return Array.from({length:points},(_,i)=>inequalityComparison(key,start+(end-start)*i/(points-1),kind));
}
