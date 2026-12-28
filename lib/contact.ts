export type ContactInput = { name: string; email: string; message: string };
export type Field = keyof ContactInput;
const MAX: Record<Field, number> = { name: 100, email: 200, message: 5000 };

/** Returns clean values, or the fields that need fixing. Used by the form and the API. */
export function checkContact(raw: unknown): { ok: true; data: ContactInput } | { ok: false; bad: Field[] } {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const get = (k: Field) => (typeof src[k] === 'string' ? (src[k] as string).trim() : '');
  const data = { name: get('name').replace(/[\r\n]+/g, ' '), email: get('email'), message: get('message') };
  const bad = (Object.keys(MAX) as Field[]).filter((k) => !data[k] || data[k].length > MAX[k]);
  if (!bad.includes('email') && !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(data.email)) bad.push('email');
  return bad.length ? { ok: false, bad } : { ok: true, data };
}
