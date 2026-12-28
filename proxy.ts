import { NextResponse, type NextRequest } from 'next/server';

// "/" goes to the visitor's language. Every other page has its language in the address.
export function proxy(req: NextRequest) {
  const first = (req.headers.get('accept-language') ?? '').trim().slice(0, 2).toLowerCase();
  const res = NextResponse.redirect(new URL(first === 'es' ? '/es' : '/en', req.url));
  res.headers.set('Vary', 'Accept-Language');
  return res;
}
export const config = { matcher: '/' };
