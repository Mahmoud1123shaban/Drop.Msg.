// Remote #d= drop storage client (final)
window.DropHash = (() => {
  const DROP_PREFIX = '#d=';
  const API_BASE = 'https://YOUR-WORKER.workers.dev'; // استبدله برابط Cloudflare Worker بتاعك

  function normalizeBase(url) {
    return String(url || '').trim().replace(/\/+$/, '');
  }

  function isWorkerConfigured() {
    const base = normalizeBase(API_BASE);
    return Boolean(base) && !base.includes('YOUR-WORKER');
  }

  async function saveDrop(payload) {
    if (!isWorkerConfigured()) {
      throw new Error('Worker API_BASE is not configured');
    }

    const res = await fetch(`${normalizeBase(API_BASE)}/drops`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Failed to save drop (${res.status})`);
    }

    const data = await res.json();
    if (!data || !data.id) {
      throw new Error('Invalid drop response');
    }

    return String(data.id);
  }

  async function fetchDrop(id) {
    if (!isWorkerConfigured()) {
      throw new Error('Worker API_BASE is not configured');
    }

    const cleanId = String(id || '').trim();
    if (!cleanId) {
      throw new Error('Missing drop id');
    }

    const res = await fetch(
      `${normalizeBase(API_BASE)}/drops/${encodeURIComponent(cleanId)}`
    );

    if (!res.ok) {
      throw new Error(`Drop not found (${res.status})`);
    }

    return res.json();
  }

  function parseDropHash(hash = window.location.hash) {
    if (!hash || !hash.startsWith(DROP_PREFIX)) return null;
    const id = hash.slice(DROP_PREFIX.length).trim();
    return id || null;
  }

  return {
    DROP_PREFIX,
    API_BASE,
    isWorkerConfigured,
    saveDrop,
    fetchDrop,
    parseDropHash,
  };
})();
