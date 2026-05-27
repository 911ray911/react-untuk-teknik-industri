# backend/lp_solver.py
from flask import Flask, request, jsonify
from pulp import LpMaximize, LpProblem,
  LpVariable, LpStatus, value

app = Flask(__name__)

@app.route('/api/lp-solve', methods=['POST'])
def lp_solve():
    data = request.json
    prob = LpProblem("Optimasi_Produksi",
                     LpMaximize)

    vars = {}
    for v in data['variables']:
        vars[v['name']] = LpVariable(
          v['name'], lowBound=v.get('low', 0),
          cat=v.get('cat', 'Continuous'))

    coef = {v['name']: v['coef']
            for v in data['variables']}
    prob += sum(coef[n] * vars[n]
                for n in coef.keys())

    for c in data['constraints']:
        expr = sum(c['coefs'].get(n,0) * vars[n]
                   for n in coef.keys())
        if c['type'] == 'leq':
            prob += expr <= c['rhs']
        elif c['type'] == 'geq':
            prob += expr >= c['rhs']

    prob.solve()

    solution = {n: value(vars[n])
                for n in coef.keys()}
    shadows = {n: vars[n].pi for n in coef.keys()}

    return jsonify({
      'status': LpStatus[prob.status],
      'objective': value(prob.objective),
      'solution': solution,
      'shadow_prices': shadows})
