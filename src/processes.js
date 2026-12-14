export function normal(rng = Math.random) {
  const u = Math.max(Number.MIN_VALUE, 1 - rng());
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function valid(p) {
  const keys = ['s0','x0','mu','sigmaG','theta','level','sigmaO','horizon','steps','paths'];
  if (keys.some(k => !Number.isFinite(p[k]))) throw new RangeError('All parameters must be finite.');
  if (p.s0 <= 0 || p.sigmaG < 0 || p.theta <= 0 || p.sigmaO < 0 || p.horizon <= 0 || !Number.isInteger(p.steps) || p.steps < 2 || p.steps > 2000 || !Number.isInteger(p.paths) || p.paths < 1 || p.paths > 100) throw new RangeError('Invalid simulation parameters.');
}
export function simulate(p, rng = Math.random) {
  valid(p);
  const dt = p.horizon / p.steps;
  const times = Array.from({length:p.steps+1},(_,i)=>i*dt);
  const gbm=[], ou=[];
  for(let j=0;j<p.paths;j++) {
    const g=[p.s0], o=[p.x0];
    for(let i=1;i<=p.steps;i++) {
      const zG=normal(rng), zO=normal(rng);
      g.push(g[i-1]*Math.exp((p.mu-0.5*p.sigmaG**2)*dt+p.sigmaG*Math.sqrt(dt)*zG));
      const decay=Math.exp(-p.theta*dt);
      const sd=p.sigmaO*Math.sqrt(-Math.expm1(-2*p.theta*dt)/(2*p.theta));
      o.push(p.level+(o[i-1]-p.level)*decay+sd*zO);
    }
    gbm.push(g);ou.push(o);
  }
  return {times,gbm,ou,dt};
}
export function theoreticalMoments(p,t) {
  if(t<0 || !Number.isFinite(t)) throw new RangeError('Time must be nonnegative and finite.');
  return {
    gbmMean:p.s0*Math.exp(p.mu*t),
    gbmVariance:p.s0**2*Math.exp(2*p.mu*t)*Math.expm1(p.sigmaG**2*t),
    ouMean:p.level+(p.x0-p.level)*Math.exp(-p.theta*t),
    ouVariance:p.sigmaO**2*(-Math.expm1(-2*p.theta*t))/(2*p.theta)
  };
}
export function sampleSummary(paths) {
  const values=paths.map(path=>path.at(-1));
  const mean=values.reduce((a,b)=>a+b,0)/values.length;
  const variance=values.reduce((a,b)=>a+(b-mean)**2,0)/values.length;
  return {mean,variance};
}
