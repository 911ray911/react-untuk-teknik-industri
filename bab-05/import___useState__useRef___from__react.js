import { useState, useRef } from 'react';

function usePokaYokeSubmit(onSubmit) {
  const [submitting, setSubmitting]
    = useState(false);
  const lastSubmit = useRef(0);

  const safeSubmit = async (data) => {
    const now = Date.now();
    if (submitting
      || now - lastSubmit.current < 2000) {
      return;
    }
    lastSubmit.current = now;
    setSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setSubmitting(false);
    }
  };

  return { safeSubmit, submitting };
}
