# backend/scheduler_api.py
from flask import Flask, request, jsonify
from ortools.sat.python import cp_model

app = Flask(__name__)

@app.route('/api/schedule', methods=['POST'])
def schedule():
    data = request.json
    jobs = data['jobs']
    machines = data['machines']
    model = cp_model.CpModel()
    horizon = sum(j['processingTime']
                  for j in jobs)

    starts, ends, intervals = {}, {}, {}
    for job in jobs:
        jid = job['id']
        starts[jid] = model.NewIntVar(
          0, horizon, f'start_{jid}')
        ends[jid] = model.NewIntVar(
          0, horizon, f'end_{jid}')
        intervals[jid] = model.NewIntervalVar(
          starts[jid], job['processingTime'],
          ends[jid], f'interval_{jid}')

    for machine in machines:
        mid = machine['id']
        mj = [intervals[j['id']] for j in jobs
              if j.get('machineId') == mid]
        model.AddNoOverlap(mj)

    makespan = model.NewIntVar(
      0, horizon, 'makespan')
    model.AddMaxEquality(makespan,
      list(ends.values()))
    model.Minimize(makespan)

    solver = cp_model.CpSolver()
    status = solver.Solve(model)

    if status == cp_model.OPTIMAL:
        sched = []
        for job in jobs:
            jid = job['id']
            sched.append({
              'jobId': jid,
              'jobName': job['name'],
              'startTime':
                solver.Value(starts[jid]),
              'endTime':
                solver.Value(ends[jid])})
        return jsonify({'status':'optimal',
          'makespan':solver.Value(makespan),
          'schedule':sched})
    return jsonify({'status':'feasible',
      'makespan':solver.Value(makespan)})

if __name__ == '__main__':
    app.run(port=5000, debug=True)
