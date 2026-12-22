import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectsGrid } from "@/components/projects/projects-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Stuff I built, and why I built it.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-28 pt-32">
      <header className="max-w-3xl">
        <p className="font-mono text-mono uppercase tracking-widest text-text-lo">
          Projects
        </p>
        <h1 className="mt-4 text-h1 font-serif text-text-hi">
          Stuff I built because something bugged me.
        </h1>
        <p className="measure mt-5 text-body text-text-mid">
          Most of these started with something annoying me. Filter by type or
          domain.
        </p>
      </header>

      <ProjectsGrid projects={projects} />
    </main>
  );
}
