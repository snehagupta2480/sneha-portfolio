import Link from "next/link";
import { activities, experience, profile, projects, roles, skills, type Role } from "@/lib/content";
import { BarFigure } from "./BarFigure";
import { FlowFigure } from "./FlowFigure";
import { RoleMap } from "./RoleMap";
import { Shell } from "./Shell";

/** The home page. Each role has its own address but shares this layout. */
export function Home({ role }: { role: Role }) {
  const config = roles[role];
  return (
    <Shell role={role} home={config.path}>
      <div className="hero wrap">
        <h1>{config.headline}</h1>
        <p className="intro">
          <b>I’m {profile.name}</b>, a final-year Computer Science student at NIT Rourkela and an{" "}
          <b>incoming SDE Intern at Amazon</b>. I interned at NatWest Group in summer 2026.
        </p>
        <div className="actions">
          <a className="btn" href={config.resume} target="_blank" rel="noopener">View resume</a>
          <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        </div>
        <RoleMap role={role} />
      </div>

      <section className="wrap" id="experience">
        <h2>Experience</h2>
        {experience.map((job) => (
          <article className="entry" id={job.id} key={job.id}>
            <div className="side">
              <h3>{job.company}</h3>
              <p>{job.title}<br />{job.dates}</p>
              {job.certificate && (
                <div className="links">
                  <a href={job.certificate} target="_blank" rel="noopener">Certificate</a>
                </div>
              )}
            </div>
            <div>
              <p className="lead">{job.lead[role]}</p>
              {job.points.length > 0 && (
                <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              )}
              {job.stack && <p className="stack">{job.stack}</p>}
            </div>
          </article>
        ))}
      </section>

      <section className="wrap" id="projects">
        <h2>Projects</h2>
        {config.projects.map((slug) => {
          const project = projects[slug];
          return (
            <article className="entry" key={slug}>
              <div className="side">
                <h3><Link href={`/projects/${slug}`}>{project.name}</Link></h3>
                <p>{project.kind}<br />{project.dates}</p>
              </div>
              <div>
                <p className="lead">{project.lead[role]}</p>
                {project.figure && <BarFigure figure={project.figure} />}
                {project.flow && <FlowFigure flow={project.flow} />}
                <p className="stack">{project.stack}</p>
                <div className="links">
                  <Link href={`/projects/${slug}`}>{project.demo ? "Read the case study and try the demo" : "Read the case study"}</Link>
                  {project.live && <a href={project.live} target="_blank" rel="noopener">Live site</a>}
                  <a href={project.code} target="_blank" rel="noopener">Code</a>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="wrap" id="skills">
        <h2>Skills</h2>
        <dl className="table">
          {config.skills.map((id) => (
            <div key={id}><dt>{skills[id].name}</dt><dd>{skills[id].items}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap">
        <h2>Education and activities</h2>
        <dl className="table">
          {activities.map((a) => (
            <div key={a.name}><dt>{a.name}</dt><dd>{a.detail}<span>{a.when}</span></dd></div>
          ))}
        </dl>
      </section>
    </Shell>
  );
}
