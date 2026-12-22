import type { Metadata } from "next";
import { Home } from "@/components/Home";

export const metadata: Metadata = {
  title: "Product",
  alternates: { canonical: "/product" },
};

export default function Page() {
  return <Home role="product" />;
}
