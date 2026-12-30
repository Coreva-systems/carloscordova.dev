import { path, projects, skills, ui } from '@/lib/content';
import { EMAIL, SITE, SOCIAL } from '@/lib/site';

// Plain facts for AI assistants, written from the same texts as the page.
export const dynamic = 'force-static';

export function GET() {
  const text = `# Carlos Cordova

> ${ui.intro.en}

${ui.open.en}

## Projects

${projects.map((p) => `- [${p.name.en}](${SITE}/en/work/${p.slug}): ${p.line.en} ${p.status.en}`).join('\n')}

## Background

${path.map((p) => `- ${p.title.en}: ${p.body.en}`).join('\n')}

## Tools

${skills.map((s) => `- ${s.title.en}: ${s.list}`).join('\n')}

## Contact

- Email: ${EMAIL}
${Object.entries(SOCIAL.me.links).map(([site, href]) => `- [${site}](${href})`).join('\n')}
- [En español](${SITE}/es)
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
