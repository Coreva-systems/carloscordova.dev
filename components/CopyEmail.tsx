'use client';
import { useState } from 'react';
import { ui } from '@/lib/content';
import { EMAIL, type Lang } from '@/lib/site';

export function CopyEmail({ lang }: { lang: Lang }) {
  const [said, setSaid] = useState<'copy' | 'copied' | 'notCopied'>('copy');
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setSaid('copied');
    } catch {
      setSaid('notCopied');
    }
    setTimeout(() => setSaid('copy'), 2500);
  }
  return <button type="button" className="demo-control" onClick={copy}><span aria-live="polite">{ui[said][lang]}</span></button>;
}
