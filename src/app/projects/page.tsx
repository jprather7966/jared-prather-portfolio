import Projects from "@/components/Projects";
import projectsData from "@/data/projects.json";

export default function ProjectPage() {
  return (
    <article className="mt-8 flex flex-col gap-8 pb-16">
      <h1 className="title">my projects.</h1>

      {projectsData.projects.length > 0 ? (
        <Projects />
      ) : (
        <p className="text-muted-foreground">Projects coming soon.</p>
      )}
    </article>
  );
}
