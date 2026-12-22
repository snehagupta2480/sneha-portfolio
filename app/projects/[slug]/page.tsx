import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BarFigure } from "@/components/BarFigure";
import { FlowFigure } from "@/components/FlowFigure";
import { RankingDemo } from "@/components/RankingDemo";
import { Shell } from "@/components/Shell";
import { projects, roles } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects[(await params).slug];
  if (!project) return {};
  return {
    title: project.name,
    description: project.lead[project.role],
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) notFound();

  const order = roles.software.projects;
  const next = projects[order[(order.indexOf(slug) + 1) % order.length]];

  return (
    <Shell role={project.role}>
      <article className="wrap case">
        <h1 className="case-title">{project.name}</h1>
        <p className="intro">{project.kind}, {project.dates}</p>
        <div className="actions">
          {project.live && <a className="btn" href={project.live} target="_blank" rel="noopener">Open live site</a>}
          <a className={project.live ? undefined : "btn"} href={project.code} target="_blank" rel="noopener">View code</a>
        </div>

        <div className="row">
          <h2>The problem</h2>
          <p>{project.problem}</p>
        </div>
        <div className="row">
          <h2>What I built</h2>
          <ul className="points">{project.built.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
        <div className="row">
          <h2>The result</h2>
          <div>
            <p className="lead">{project.result}</p>
            {project.figure && <BarFigure figure={project.figure} />}
                {project.flow && <FlowFigure flow={project.flow} />}
          </div>
        </div>
        {project.demo === "ranking" && (
          <div className="row">
            <h2>Try the ranking</h2>
            <div>
              <p>
                Move the sliders and watch the order change. This is a small demo of the idea with made-up routes, not live railway data.
              </p>
              <RankingDemo />
            </div>
          </div>
        )}
        <div className="row">
          <h2>Built with</h2>
          <p>{project.stack}</p>
        </div>
        <p className="next">Next project: <Link href={`/projects/${next.slug}`}>{next.name}</Link></p>
      </article>
    </Shell>
  );
}
