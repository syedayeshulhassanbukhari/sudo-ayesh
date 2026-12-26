import { useMemo, type ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { PROFILE, PROJECTS } from '@/data/portfolio';
import { GUIDES } from '@/data/guides';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { guideMeta, homeMeta } from '@/seo/meta';
import NotFound from './NotFound';

// Turns "[label](url)" inside a text into links.
const withLinks = (text: string): ReactNode[] =>
  text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return m
      ? <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className="text-toon-glow underline underline-offset-4 hover:text-white">{m[1]}</a>
      : part;
  });

const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function GuidePage() {
  const { slug } = useParams();
  const guide = GUIDES.find(g => g.slug === slug);
  useDocumentMeta(useMemo(() => (guide ? guideMeta(guide) : homeMeta()), [guide]));

  if (!guide) return <NotFound />;

  const project = PROJECTS.find(p => p.slug === guide.project);
  const body = 'font-tech text-lg leading-relaxed text-slate-300';

  return (
    <article className="px-4 pb-16 pt-28 md:px-6">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="font-tech text-base font-semibold text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-white">{PROFILE.name}</Link></li>
            {project && (
              <>
                <li aria-hidden="true">/</li>
                <li><Link to={`/project/${project.slug}/`} className="hover:text-white">{project.title}</Link></li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-toon-glow">Guide</li>
          </ol>
        </nav>

        <header className="mt-6">
          <h1 className="toon-heading text-3xl leading-tight md:text-5xl">{guide.title}</h1>
          <p className="mt-3 font-tech text-base text-slate-400">
            By {PROFILE.name}, <time dateTime={guide.updated}>{day(guide.updated)}</time>
          </p>
          <p className={`mt-6 ${body}`}>{guide.intro}</p>
        </header>

        {guide.sections.map(s => (
          <section key={s.title} className="mt-12">
            <h2 className="toon-heading text-2xl">{s.title}</h2>
            {s.text?.map(t => <p key={t} className={`mt-4 ${body}`}>{withLinks(t)}</p>)}
            {s.table && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left font-tech text-base text-slate-300 md:text-lg">
                  <thead>
                    <tr className="border-b-2 border-toon-line">
                      {s.table.head.map(h => h
                        ? <th key={h} scope="col" className="py-3 pr-4 font-bold text-white">{h}</th>
                        : <td key="corner" />)}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map(([name, ...cells]) => (
                      <tr key={name} className="border-b border-toon-line align-top">
                        <th scope="row" className="py-3 pr-4 font-bold text-white md:whitespace-nowrap">{name}</th>
                        {cells.map((c, i) => <td key={i} className="py-3 pr-4">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.steps && (
              <ol className={`mt-4 list-decimal space-y-3 pl-6 marker:font-bold marker:text-toon-yellow ${body}`}>
                {s.steps.map(t => <li key={t} className="pl-2">{withLinks(t)}</li>)}
              </ol>
            )}
            {s.list && (
              <ul className={`mt-4 list-disc space-y-3 pl-6 marker:text-toon-glow ${body}`}>
                {s.list.map(t => <li key={t} className="pl-2">{withLinks(t)}</li>)}
              </ul>
            )}
            {s.after && <p className={`mt-4 ${body}`}>{withLinks(s.after)}</p>}
          </section>
        ))}

        {project && (
          <div className="mt-16 border-t-2 border-dashed border-toon-line pt-8">
            <Link to={`/project/${project.slug}/`} className="btn-toon btn-blue">
              More about {project.title} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
