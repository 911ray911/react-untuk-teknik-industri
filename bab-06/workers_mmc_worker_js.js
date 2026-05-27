// workers/mmc.worker.js
self.onmessage = function(e) {
  const {lambda, mu, c, maxN} = e.data;
  const rho = lambda / (c * mu);

  function factorial(n) {
    let r = 1; for(let i=2;i<=n;i++) r*=i;
    return r;}

  let sumP0 = 0;
  for(let n=0; n<c; n++)
    sumP0 += Math.pow(lambda/mu, n)/factorial(n);

  const termC = Math.pow(lambda/mu, c)
    / factorial(c);
  const denom = c*mu/(c*mu - lambda);

  const P0 = 1/(sumP0 + termC * denom);
  const Pw = termC * denom * P0;
  const Lq = Pw * lambda/(c*mu - lambda);
  const Wq = Lq / lambda;
  const W = Wq + 1/mu;
  const L = lambda * W;

  const util = rho;

  const probs = [];
  for(let n=0; n<=maxN; n++) {
    if(n < c)
      probs.push(P0*Math.pow(lambda/mu,n)
        /factorial(n));
    else
      probs.push(P0*Math.pow(lambda/mu,n)
        /(factorial(c)*Math.pow(c,n-c)));
  }

  self.postMessage({P0,Pw,Lq,Wq,W,L,util,probs});
};
