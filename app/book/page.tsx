import type { Metadata } from "next";
import { Consultation } from "@/components/site/consultation/consultation";

const title = "Book a Consultation | Midpoint";
const description = "Discuss an upcoming project with Midpoint and decide what your team needs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/book" },
  openGraph: { title, description, type: "website" },
};

export default function BookPage() {
  return (
    <main>
      <Consultation />
    </main>
  );
}
