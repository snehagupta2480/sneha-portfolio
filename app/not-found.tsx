import Link from "next/link";
import { Shell } from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell role="software">
      <div className="wrap hero">
        <h1>This page doesn’t exist.</h1>
        <p className="intro">The link may be old or mistyped.</p>
        <div className="actions"><Link className="btn" href="/">Go to the home page</Link></div>
      </div>
    </Shell>
  );
}
