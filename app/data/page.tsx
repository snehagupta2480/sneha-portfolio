import type { Metadata } from "next";
import { Home } from "@/components/Home";

export const metadata: Metadata = {
  title: "Data and ML",
  alternates: { canonical: "/data" },
};

export default function Page() {
  return <Home role="data" />;
}
