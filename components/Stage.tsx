import Image from 'next/image';
import { ui, type Project } from '@/lib/content';
import type { Lang } from '@/lib/site';

type ClipProps = { src: string; w: number; h: number; sizes: string; alt?: string; first?: boolean };

/** Loads in steps: a skeleton holds the place, then the picture, then the video fades in over it.
    DemoControl decides when a video starts to load. Small screens get smaller files. */
const Clip = ({ src, w, h, sizes, alt = '', first = false }: ClipProps) => (
  <div className="clip" style={{ aspectRatio: `${w} / ${h}` }}>
    <Image src={`/video/${src}.webp`} alt={alt} width={w} height={h} sizes={sizes} preload={first} />
    <video data-demo width={w} height={h} muted loop playsInline preload="none" aria-hidden="true">
      <source src={`/video/${src}-sm.mp4`} type="video/mp4" media="(max-width: 860px)" />
      <source src={`/video/${src}.mp4`} type="video/mp4" />
    </video>
  </div>
);

/** The real product on a laptop and a phone. Without a clip it shows the still picture. */
export function Stage({ p, lang, big = false }: { p: Project; lang: Lang; big?: boolean }) {
  if (!p.demo && !p.shot) return null;
  return (
    <div className="stage">
      <div className="laptop">
        {p.demo ? (
          <Clip src={p.demo.desk} w={p.demo.w} h={p.demo.h} sizes={big ? '(max-width: 1240px) 86vw, 900px' : '(max-width: 860px) 85vw, 640px'} alt={big ? `${ui.demoOf[lang]} ${p.name[lang]}` : ''} first={big} />
        ) : (
          <Image src={p.shot!.src} alt={big ? p.shot!.alt[lang] : ''} width={1350} height={844} sizes={big ? '(max-width: 1240px) 90vw, 1000px' : '(max-width: 860px) 90vw, 600px'} preload={big} />
        )}
      </div>
      {p.demo && <div className="phone"><Clip src={p.demo.phone} w={390} h={798} sizes={big ? '(max-width: 860px) 20vw, 220px' : '(max-width: 860px) 20vw, 150px'} /></div>}
    </div>
  );
}
