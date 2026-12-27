/* Yoddha Academy India - Service Worker for Top-Bar Mobile & Desktop Notifications */
const SW_CACHE_NAME = 'yoddha-sw-context-v1';
const CONTEXT_URL = '/__yoddha_sw_context__';
const SEEN_URL = '/__yoddha_sw_seen__';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.resolve()
      .then(() => self.clients.claim())
      .then(() => checkCloudAndNotify())
      .catch(() => {})
  );
});

async function readSwJson(keyUrl, fallback) {
  try {
    const cache = await caches.open(SW_CACHE_NAME);
    const res = await cache.match(keyUrl);
    if (!res) return fallback;
    return await res.json();
  } catch (e) {
    return fallback;
  }
}

async function writeSwJson(keyUrl, value) {
  try {
    const cache = await caches.open(SW_CACHE_NAME);
    await cache.put(
      keyUrl,
      new Response(JSON.stringify(value || {}), {
        headers: { 'Content-Type': 'application/json' }
      })
    );
  } catch (e) {}
}

function isStudentVerifiedSw(s) {
  if (!s) return false;
  const st = String(s.status || '').trim().toLowerCase();
  const fee = String(s.feeStatus || '').trim().toLowerCase();
  return st === 'active' && fee === 'paid' && !s.levelUpPending;
}

async function showTopOsNotification(title, body, tag, targetPage) {
  if (!self.registration || typeof self.registration.showNotification !== 'function') return;
  try {
    await self.registration.showNotification(title || 'Yoddha Academy India', {
      body: body || '',
      icon: 'logo.png',
      badge: 'logo.png',
      tag: tag || 'yoddha-alert',
      renotify: true,
      requireInteraction: true,
      vibrate: [240, 100, 240],
      data: {
        url: './',
        targetPage: targetPage || 'dashboard'
      }
    });
  } catch (e) {}
}

async function checkCloudAndNotify() {
  const ctx = await readSwJson(CONTEXT_URL, null);
  if (!ctx || !ctx.isLoggedIn || !ctx.webhookUrl) return;
  if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') return;

  try {
    const sep = ctx.webhookUrl.includes('?') ? '&' : '?';
    const resp = await fetch(`${ctx.webhookUrl}${sep}action=readAll&_sw=${Date.now()}`, { cache: 'no-store' });
    if (!resp || !resp.ok) return;
    const data = await resp.json();
    if (!data || !Array.isArray(data.students)) return;

    const seen = await readSwJson(SEEN_URL, { keys: {} });
    if (!seen.keys || typeof seen.keys !== 'object') seen.keys = {};
    const nowMs = Date.now();
    const role = String(ctx.role || 'Admin').toLowerCase();
    const isTrainer = role === 'trainer';
    const myTrnId = String(ctx.trainerId || '').trim().toUpperCase();
    let changed = false;

    if (!isTrainer) {
      for (const s of data.students) {
        const sId = String(s.studentId || s.id || '').trim().toUpperCase();
        const isPend = Boolean(s && (s.status === 'Pending Approval' || s.status === 'Pending' || s.levelUpPending === true));
        if (!sId || !isPend) continue;
        const key = 'pend_' + sId + '_' + (s.levelUpPending ? (s.pendingNextLevel || 'lvlup') : 'new');
        if (!seen.keys[key]) {
          seen.keys[key] = nowMs;
          changed = true;
          await showTopOsNotification(
            s.levelUpPending ? 'Level-Up Request For Approval' : 'New Student Pending Approval',
            `${s.studentName || sId} (${sId}) submitted by ${s.trainerName || s.trainerId || 'Trainer'}`,
            key,
            'verification'
          );
        }
      }
    } else if (myTrnId) {
      for (const s of data.students) {
        const sId = String(s.studentId || s.id || '').trim().toUpperCase();
        const sTrn = String(s.trainerId || '').trim().toUpperCase();
        if (!sId || sTrn !== myTrnId) continue;
        const activeNow = isStudentVerifiedSw(s);
        const key = 'act_' + sId + '_' + (s.requestedLevel || 'Level1');
        if (activeNow && !seen.keys[key]) {
          const stamp = String(s.verifiedAt || s.updatedAt || '');
          const ts = Date.parse(stamp);
          seen.keys[key] = nowMs;
          changed = true;
          if (!isNaN(ts) && (nowMs - ts) <= 48 * 3600 * 1000) {
            await showTopOsNotification(
              'Student Approved & Activated!',
              `${s.studentName || sId} (${sId}) has been approved by Admin HQ and is now ACTIVE.`,
              key,
              'students'
            );
          }
        }
      }
    }

    if (changed) {
      await writeSwJson(SEEN_URL, seen);
    }
  } catch (e) {}
}

self.addEventListener('message', (event) => {
  const msg = event && event.data;
  if (!msg || typeof msg !== 'object') return;

  if (msg.type === 'SYNC_PUSH_CONTEXT') {
    event.waitUntil((async () => {
      await writeSwJson(CONTEXT_URL, msg.context || null);
      if (msg.seenKeys && typeof msg.seenKeys === 'object') {
        const cur = await readSwJson(SEEN_URL, { keys: {} });
        cur.keys = Object.assign({}, cur.keys || {}, msg.seenKeys);
        await writeSwJson(SEEN_URL, cur);
      }
    })());
  } else if (msg.type === 'SHOW_ALERT') {
    event.waitUntil(
      showTopOsNotification(msg.title, msg.body, msg.tag, msg.targetPage)
    );
  } else if (msg.type === 'POLL_NOW') {
    event.waitUntil(checkCloudAndNotify());
  }
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'yoddha-portal-alerts') {
    event.waitUntil(checkCloudAndNotify());
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'yoddha-portal-sync') {
    event.waitUntil(checkCloudAndNotify());
  }
});

self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (e) {
    payload = { title: 'Yoddha Academy India', body: event.data ? event.data.text() : '' };
  }
  event.waitUntil(
    showTopOsNotification(
      payload.title || 'Yoddha Academy Alert',
      payload.body || 'Tap to view latest student update.',
      payload.tag || 'yoddha-web-push',
      payload.targetPage || 'dashboard'
    )
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetPage = (event.notification && event.notification.data && event.notification.data.targetPage) || 'dashboard';
  event.waitUntil((async () => {
    const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clientList) {
      if ('focus' in client) {
        await client.focus();
        client.postMessage({ type: 'OPEN_NOTIFICATION_PAGE', targetPage });
        return;
      }
    }
    if (self.clients.openWindow) {
      await self.clients.openWindow('./?openPage=' + encodeURIComponent(targetPage));
    }
  })());
});
