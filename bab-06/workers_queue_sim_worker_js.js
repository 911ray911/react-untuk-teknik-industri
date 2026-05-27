// workers/queue-sim.worker.js
self.onmessage = function(e) {
  const {arrivalRate,serviceRate,duration}=e.data;
  let time=0, queue=0, serverBusy=false;
  let nextArr=exp(arrivalRate);
  let nextDep=Infinity;
  const history=[];

  while(time<duration){
    if(nextArr<=nextDep){
      time=nextArr; queue++;
      nextArr=time+exp(arrivalRate);
      if(!serverBusy){serverBusy=true;
        queue--; nextDep=time+exp(serviceRate);}
    } else {
      time=nextDep;
      if(queue>0){queue--;
        nextDep=time+exp(serviceRate);}
      else {serverBusy=false;
        nextDep=Infinity;}
    }
    history.push({time,queue,serverBusy});}
  self.postMessage(history);};

function exp(rate){
  return -Math.log(Math.random())/rate;}
