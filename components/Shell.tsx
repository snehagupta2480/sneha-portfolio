import Link from "next/link";
import type { ReactNode } from "react";
import { profile, type Role } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { CopyButton } from "./CopyButton";
import { ThemeToggle } from "./ThemeToggle";

/** Header, footer and line colour shared by every page. */
export function Shell({
  role,
  home = "/",
  children,
}: {
  role: Role;
  home?: string;
  children: ReactNode;
}) {
  const formReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO);
  return (
    <div className="page" data-role={role}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <nav className="wrap" aria-label="Main">
          <Link className="name" href={home}>{profile.name}</Link>
          <Link className="opt" href={`${home}#experience`}>Experience</Link>
          <Link href={`${home}#projects`}>Projects</Link>
          <Link className="opt" href={`${home}#skills`}>Skills</Link>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="contact" id="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <p>{formReady ? "Send a message here, or email me directly." : "Email is the quickest way to reach me."}</p>
          {formReady && <ContactForm email={profile.email} />}
          <div className="mail-row">
            <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyButton text={profile.email} />
          </div>
          <ul>
            <li><a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener">GitHub</a></li>
            <li><a href={profile.leetcode} target="_blank" rel="noopener">LeetCode</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
