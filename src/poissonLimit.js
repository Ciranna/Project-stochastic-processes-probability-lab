// A single cell count in Multinomial(n; p1,...,pr) has Binomial(n,p1) law.
// Setting p1=lambda/n produces the rare-event Poisson limit.
export function validate(n,lambda){
 if(!Number.isSafeInteger(n)||n<1||n>10000000)throw new RangeError('n must be an integer from 1 to 10,000,000');
 if(!Number.isFinite(lambda)||lambda<0||lambda>1000||lambda>n)throw new RangeError('lambda must be finite and between 0 and n');
}
export function poissonPMF(k,lambda){
 if(!Number.isInteger(k)||k<0||!Number.isFinite(lambda)||lambda<0)throw new RangeError('Invalid Poisson parameters');
 if(lambda===0)return k===0?1:0;
 let v=Math.exp(-lambda);if(k===0)return v;
 // log factorial avoids overflow and retains accuracy for moderate k.
 let logFactorial=0;for(let i=2;i<=k;i++)logFactorial+=Math.log(i);
 return Math.exp(-lambda+k*Math.log(lambda)-logFactorial);
}
export function binomialPMF(k,n,p){
 if(!Number.isSafeInteger(n)||n<0||!Number.isInteger(k)||!Number.isFinite(p)||p<0||p>1)throw new RangeError('Invalid Binomial parameters');
 if(k<0||k>n)return 0;
 if(p===0)return k===0?1:0;
 if(p===1)return k===n?1:0;
 let logC=0;const m=Math.min(k,n-k);for(let i=1;i<=m;i++)logC+=Math.log(n-m+i)-Math.log(i);
 return Math.exp(logC+k*Math.log(p)+(n-k)*Math.log1p(-p));
}
export function comparison(n,lambda,maxK=25){
 validate(n,lambda);
 if(!Number.isInteger(maxK)||maxK<0||maxK>200)throw new RangeError('Invalid chart range');
 const p=lambda/n;const rows=[];let shownB=0,shownP=0,shownAbs=0;
 for(let k=0;k<=maxK;k++){
  const b=binomialPMF(k,n,p),q=poissonPMF(k,lambda);
  rows.push({k,binomial:b,poisson:q,difference:Math.abs(b-q)});
  shownB+=b;shownP+=q;shownAbs+=Math.abs(b-q);
 }
 // Tail bins make the total variation approximation valid even if the chart is truncated.
 const tailB=Math.max(0,1-shownB),tailP=Math.max(0,1-shownP);
 // The reported distance is an upper bound (tail |difference| <= sum of tails).
 const tvUpper=Math.min(1,0.5*(shownAbs+tailB+tailP));
 const tvLower=0.5*(shownAbs+Math.abs(tailB-tailP));
 return {n,lambda,p,rows,tailB,tailP,tvLower,tvUpper,leCamBound:Math.min(1,2*lambda*lambda/n),meanBinomial:lambda,varianceBinomial:lambda*(1-p),meanPoisson:lambda,variancePoisson:lambda};
}
