const API_BASE = 'https://countapi.mileshilliard.com/api/v1';

// Private OOPS Shop counter keys (scoped exclusively to this store)
const KEY_PREFIX = 'oopsshop_ghadir_76185163';
const TOTAL_KEY = `${KEY_PREFIX}_visits_total`;
const UNIQUE_KEY = `${KEY_PREFIX}_visitors_unique`;

const SESSION_FLAG = 'oops_visit_counted_session_v1';
const UNIQUE_FLAG = 'oops_visitor_unique_v1';
const LOCAL_CACHE_KEY = 'oops_visitor_stats_cache_v1';
const OWNER_AUTH_KEY = 'oops_owner_authenticated';

export interface VisitorStats {
  totalVisits: number;
  uniqueVisitors: number;
  todayVisits: number;
  todayLabel: string;
  isLiveCloud: boolean;
  lastUpdated: string;
}

let trackedInMemory = false;

function getTodayKeyAndLabel(): { key: string; label: string; dateStr: string } {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const dateStr = `${y}-${m}-${d}`;
  const label = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  return {
    key: `${KEY_PREFIX}_day_${y}_${m}_${d}`,
    label,
    dateStr,
  };
}

interface LocalCache {
  totalVisits: number;
  uniqueVisitors: number;
  todayVisits: number;
  dateStr: string;
}

function readLocalCache(): LocalCache {
  const { dateStr } = getTodayKeyAndLabel();
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) {
      return { totalVisits: 0, uniqueVisitors: 0, todayVisits: 0, dateStr };
    }
    const parsed = JSON.parse(raw) as Partial<LocalCache>;
    return {
      totalVisits: Number(parsed.totalVisits) || 0,
      uniqueVisitors: Number(parsed.uniqueVisitors) || 0,
      todayVisits:
        parsed.dateStr === dateStr ? Number(parsed.todayVisits) || 0 : 0,
      dateStr,
    };
  } catch {
    return { totalVisits: 0, uniqueVisitors: 0, todayVisits: 0, dateStr };
  }
}

function writeLocalCache(cache: LocalCache) {
  try {
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // ignore storage errors
  }
}

async function hitRemoteKey(key: string): Promise<number | null> {
  try {
    const res = await fetch(`${API_BASE}/hit/${encodeURIComponent(key)}`, {
      method: 'GET',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: number | string };
    const num = Number(data.value);
    return Number.isFinite(num) ? num : null;
  } catch {
    return null;
  }
}

async function getRemoteKey(
  key: string
): Promise<{ ok: boolean; value: number }> {
  try {
    const res = await fetch(`${API_BASE}/get/${encodeURIComponent(key)}`, {
      method: 'GET',
      cache: 'no-store',
    });
    if (res.status === 404) {
      // Key does not exist yet on cloud -> genuinely 0 visits so far
      return { ok: true, value: 0 };
    }
    if (!res.ok) return { ok: false, value: 0 };
    const data = (await res.json()) as { value?: number | string };
    const num = Number(data.value);
    return { ok: Number.isFinite(num), value: Number.isFinite(num) ? num : 0 };
  } catch {
    return { ok: false, value: 0 };
  }
}

/**
 * Silently records a storefront visit (never shown to shoppers, never called on /admin).
 * Counts once per browser session for Total/Today, and once per device for Unique Visitors.
 */
export async function trackStorefrontVisit(): Promise<void> {
  if (typeof window === 'undefined' || trackedInMemory) return;

  try {
    // Do not count the shop owner when hopping between /admin and live preview
    if (sessionStorage.getItem(OWNER_AUTH_KEY) === 'true') return;
    if (sessionStorage.getItem(SESSION_FLAG) === '1') return;

    trackedInMemory = true;
    sessionStorage.setItem(SESSION_FLAG, '1');

    const isFirstTimeDevice = localStorage.getItem(UNIQUE_FLAG) !== '1';
    if (isFirstTimeDevice) {
      localStorage.setItem(UNIQUE_FLAG, '1');
    }

    const { key: todayKey, dateStr } = getTodayKeyAndLabel();
    const local = readLocalCache();
    local.totalVisits += 1;
    local.todayVisits += 1;
    if (isFirstTimeDevice) local.uniqueVisitors += 1;
    local.dateStr = dateStr;
    writeLocalCache(local);

    // Fire live global cross-device counter updates in parallel
    const [remoteTotal, remoteToday, remoteUnique] = await Promise.all([
      hitRemoteKey(TOTAL_KEY),
      hitRemoteKey(todayKey),
      isFirstTimeDevice ? hitRemoteKey(UNIQUE_KEY) : Promise.resolve(null),
    ]);

    if (remoteTotal !== null || remoteToday !== null || remoteUnique !== null) {
      writeLocalCache({
        totalVisits: Math.max(local.totalVisits, remoteTotal ?? 0),
        todayVisits: Math.max(local.todayVisits, remoteToday ?? 0),
        uniqueVisitors: Math.max(local.uniqueVisitors, remoteUnique ?? 0),
        dateStr,
      });
    }
  } catch {
    // Never interrupt storefront experience
  }
}

/**
 * Reads live global visitor counts for the password-protected /admin dashboard only.
 * Does NOT increment any counter.
 */
export async function fetchAdminVisitorStats(): Promise<VisitorStats> {
  const { key: todayKey, label: todayLabel, dateStr } = getTodayKeyAndLabel();
  const local = readLocalCache();

  const [totalRes, uniqueRes, todayRes] = await Promise.all([
    getRemoteKey(TOTAL_KEY),
    getRemoteKey(UNIQUE_KEY),
    getRemoteKey(todayKey),
  ]);

  const isLiveCloud = totalRes.ok && uniqueRes.ok && todayRes.ok;

  const totalVisits = isLiveCloud
    ? Math.max(totalRes.value, local.totalVisits)
    : local.totalVisits;
  const uniqueVisitors = isLiveCloud
    ? Math.max(uniqueRes.value, local.uniqueVisitors)
    : local.uniqueVisitors;
  const todayVisits = isLiveCloud
    ? Math.max(todayRes.value, local.todayVisits)
    : local.todayVisits;

  if (isLiveCloud) {
    writeLocalCache({ totalVisits, uniqueVisitors, todayVisits, dateStr });
  }

  return {
    totalVisits,
    uniqueVisitors,
    todayVisits,
    todayLabel,
    isLiveCloud,
    lastUpdated: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}
