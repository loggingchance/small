(() => {
  'use strict';
  if (location.origin !== 'https://small.vtfbs.com' || !['/', '/index.html'].includes(location.pathname) || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || !globalThis.crypto?.getRandomValues || typeof fetch !== 'function') return;
  let sent = false;
  const send = () => {
    if (sent || document.prerendering || document.visibilityState !== 'visible') return;
    sent = true;
    document.removeEventListener('visibilitychange', send);
    document.removeEventListener('prerenderingchange', send);
    const event = Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('');
    fetch('https://small-report-page-count.steve760060.chatgpt.site/api/count', {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ path: '/', event })
    }).catch(() => {});
  };
  document.addEventListener('visibilitychange', send);
  document.addEventListener('prerenderingchange', send);
  send();
})();
