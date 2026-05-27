// workers/sensitivity.worker.js
self.onmessage = function(e) {
  const {baseConfig, paramToVary, range} = e.data;
  const results = [];

  const steps = 20;
  const min = baseConfig[paramToVary]*(1-range);
  const max = baseConfig[paramToVary]*(1+range);
  const step = (max-min)/steps;

  for(let v=min; v<=max; v+=step) {
    const config = {...baseConfig,
      [paramToVary]: v};

    const result = solveModel(config);
    results.push({
      paramValue: v,
      objective: result.objective,
      feasible: result.feasible,
      activeConstraints: result.activeConstraints
    });
  }

  self.postMessage({
    paramToVary, results,
    baseObjective: results.find(
      r=>Math.abs(r.paramValue
        -baseConfig[paramToVary])<step/2
    )?.objective
  });
};

function solveModel(config) {
  return { objective: 100-2*config.x+0.1
    *config.x*config.x, feasible: true,
    activeConstraints: ['jam_mesin'] };
}
