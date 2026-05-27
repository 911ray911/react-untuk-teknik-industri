// workers/inventory-mc.worker.js
self.onmessage = function(e) {
  const {
    Q, R, demandMean, demandStd,
    leadTime, holdingCost, orderCost,
    shortageCost, days, trials
  } = e.data;

  let totalCost = 0;
  const results = [];

  for(let t=0; t<trials; t++) {
    let inventory = Q + R;
    let cost = 0;
    let stockoutDays = 0;

    for(let d=0; d<days; d++) {
      const demand = Math.max(0,
        gaussianRandom(demandMean, demandStd));

      if(d > 0 && d % leadTime === 0
         && inventory <= R) {
        inventory += Q;
        cost += orderCost;
      }

      if(inventory >= demand) {
        inventory -= demand;
        cost += inventory * holdingCost;
      } else {
        const shortage = demand - inventory;
        cost += shortage * shortageCost;
        inventory = 0;
        stockoutDays++;
      }
    }
    totalCost += cost;
    results.push({trial: t, cost,
      stockoutDays});
  }

  const avgCost = totalCost / trials;
  const avgStockout = results.reduce(
    (s,r)=>s+r.stockoutDays,0)/trials;

  self.postMessage({
    avgCost, avgStockout, Q, R, results,
    summary: {
      avgDailyCost: avgCost/days,
      serviceLevel: 1-avgStockout/days
    }});
};

function gaussianRandom(mean, std) {
  let u=0, v=0;
  while(u===0) u=Math.random();
  while(v===0) v=Math.random();
  return mean+std*Math.sqrt(-2*Math.log(u))
    *Math.cos(2*Math.PI*v);
}
