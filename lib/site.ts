export const SITE = 'https://www.carloscordova.dev';
export const EMAIL = 'hello@carloscordova.dev';
export const LINKS = {
  GitHub: 'https://github.com/cordovacarlos22',
  LinkedIn: 'https://www.linkedin.com/in/carloscordovadev/',
  X: 'https://twitter.com/carlosc_dev',
};
/** The businesses, linked from the first screen and the footer. */
export const VENTURES = {
  agency: { name: 'Coreva Systems', href: 'https://www.corevasystems.com/en' },
  school: { name: 'Tagi Academy', href: 'https://tagiacademy.com' },
};
const ig = (name: string) => `https://www.instagram.com/${name}/`;
/** Social accounts, in the order the footer shows them. */
export const SOCIAL = {
  me: { name: 'Carlos Cordova', links: { ...LINKS, Instagram: ig('carloscordova.dev') } as Record<string, string> },
  coreva: { name: 'Coreva Systems', links: { Instagram: ig('coreva.systems'), 'Instagram El Salvador': ig('coreva.systems.sv') } as Record<string, string> },
  tagi: { name: 'Tagi Academy', links: { Instagram: ig('tagi.academy'), TikTok: 'https://www.tiktok.com/@tagi.academy', YouTube: 'https://www.youtube.com/@academytagi', Facebook: 'https://www.facebook.com/1554647637732482' } as Record<string, string> },
  cuidacloud: { name: 'CuidaCloud', links: { Instagram: ig('cuida.cloud') } as Record<string, string> },
  cheros: { name: 'Cheros POS', links: { Instagram: ig('cheros.pos') } as Record<string, string> },
  varel: { name: 'Varel', links: { Instagram: ig('wearvarel'), Facebook: 'https://www.facebook.com/people/Varel/61550473701224/' } as Record<string, string> },
};
export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);
