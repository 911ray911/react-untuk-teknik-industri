// utils/logger.js
const LOG_LEVELS = {
  debug: 0, info: 1, warn: 2, error: 3
};

const currentLevel = import.meta.env.PROD
  ? LOG_LEVELS.info
  : LOG_LEVELS.debug;

function log(level, message, context = {}) {
  if (LOG_LEVELS[level] < currentLevel) return;

  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    environment: import.meta.env.MODE,
    ...context
  };

  if (level === 'error') {
    console.error(JSON.stringify(entry));
    if (window.Sentry)
      Sentry.captureMessage(message, {
        level: 'error',
        extra: context
      });
  } else if (level === 'warn') {
    console.warn(JSON.stringify(entry));
  } else {
    console.log(JSON.stringify(entry));
  }

  if (import.meta.env.PROD) {
    sendToLogService(entry);
  }
}

async function sendToLogService(entry) {
  await fetch('/api/logs', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(entry),
    keepalive: true
  }).catch(() => {});
}

export const logger = {
  debug: (msg,ctx)=>log('debug',msg,ctx),
  info: (msg,ctx)=>log('info',msg,ctx),
  warn: (msg,ctx)=>log('warn',msg,ctx),
  error: (msg,ctx)=>log('error',msg,ctx),
};
