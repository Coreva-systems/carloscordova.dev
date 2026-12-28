/** Reads the Coreva Systems repositories so the home page shows what changed last. */
export type Repo = { name: string; description: string | null; homepage: string | null; topics?: string[]; archived: boolean; pushed_at: string | null };
/** `slug` points to a project page; the rest is only for repositories without one. */
export type Update = { key: string; date: string; slug?: string; name?: string; href?: string; note?: { en: string; es: string } };

export const TOPIC = 'portfolio';
/** Repositories behind a project that is already on this site. They show without a topic. */
export const REPO_PROJECT: Record<string, string> = {
  'cheros-web': 'cheros-pos',
  'cuidacloud-web': 'cuidacloud',
  'cuidacloud-app': 'cuidacloud',
  'cuidacloud-demos': 'brisalma',
  corevasystems: 'coreva-systems',
};

const title = (repo: string) => repo.replace(/[-_]+/g, ' ').replace(/^./, (c) => c.toUpperCase());
const web = (url: string | null) => (url && /^https:\/\//.test(url) ? url : undefined);
/** "English | Español" gives both languages; one text is used for both. */
const note = (text: string | null) => {
  const [en, es] = (text ?? '').split('|').map((s) => s.trim());
  return en ? { en, es: es || en } : undefined;
};

/**
 * One line per product, newest first. A repository without a project page needs the topic,
 * and so does showing any description, so nothing private appears by accident.
 */
export function latest(repos: Repo[], max = 6): Update[] {
  const seen = new Map<string, Update>();
  const newest = repos.filter((r) => !r.archived && r.pushed_at).sort((a, b) => b.pushed_at!.localeCompare(a.pushed_at!));
  for (const r of newest) {
    const tagged = r.topics?.includes(TOPIC) ?? false;
    const slug = Object.hasOwn(REPO_PROJECT, r.name) ? REPO_PROJECT[r.name] : undefined;
    if (!slug && !tagged) continue;
    const key = slug ?? r.name;
    const text = tagged ? note(r.description) : undefined;
    const old = seen.get(key);
    if (old) { old.note ??= text; continue; }
    seen.set(key, { key, date: r.pushed_at!, note: text, ...(slug ? { slug } : { name: title(r.name), href: web(r.homepage) }) });
  }
  return [...seen.values()].slice(0, max);
}

/**
 * Asks GitHub at most once an hour. If GitHub fails during a build or in development, the section hides.
 * If it fails during the hourly refresh, the error makes Next.js keep serving the last good page.
 */
export async function getLatest(): Promise<Update[]> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const res = await fetch('https://api.github.com/orgs/Coreva-systems/repos?per_page=100&sort=pushed', {
      headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    return latest(await res.json());
  } catch (e) {
    console.error('Latest work not loaded:', e instanceof Error ? e.message : e);
    if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') throw e;
    return [];
  }
}
