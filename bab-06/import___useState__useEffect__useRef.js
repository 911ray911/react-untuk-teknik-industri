import { useState, useEffect, useRef }
  from 'react';

function useWorker(workerPath) {
  const workerRef = useRef(null);
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    workerRef.current = new Worker(
      new URL(workerPath, import.meta.url));
    workerRef.current.onmessage = (e) => {
      setResult(e.data); setRunning(false);};
    return () => workerRef.current?.terminate();
  }, [workerPath]);

  function run(data) { setRunning(true);
    setResult(null);
    workerRef.current?.postMessage(data); }
  return { result, running, run };}
