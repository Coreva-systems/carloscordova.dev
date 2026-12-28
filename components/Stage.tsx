import Image from 'next/image';
import { ui, type Project } from '@/lib/content';
import type { Lang } from '@/lib/site';

const Clip = ({ src, w, h, label }: { src: string; w: number; h: number; label?: string }) => (
  <video data-demo src={`/video/${src}.mp4`} poster={`/video/${src}.webp`} width={w} height={h} muted loop playsInline preload="none" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} />
);

/** The real product on a laptop and a phone. Without a clip it shows the still picture. */
export function Stage({ p, lang, big = false }: { p: Project; lang: Lang; big?: boolean }) {
  if (!p.demo && !p.shot) return null;
  return (
    <div className="stage">
      <div className="laptop">
        {p.demo ? (
          <Clip src={p.demo.desk} w={p.demo.w} h={p.demo.h} label={big ? `${ui.demoOf[lang]} ${p.name[lang]}` : undefined} />
        ) : (
          <Image src={p.shot!.src} alt={big ? p.shot!.alt[lang] : ''} width={1350} height={844} sizes={big ? '(max-width: 1240px) 90vw, 1000px' : '(max-width: 860px) 90vw, 600px'} preload={big} />
        )}
      </div>
      {p.demo && <div className="phone"><Clip src={p.demo.phone} w={390} h={798} /></div>}
    </div>
  );
}
