import { Star } from "lucide-react";
import { LinkedText } from "@/components/linked-text";
import type { Project } from "@/lib/projects";

// UTC keeps the server and the browser on the same month.
const month = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

function Dates({ created, updated }: { created: string; updated: string }) {
  const [start, end] = [created, updated].map((date) => month.format(new Date(date)));
  return (
    <p className="shrink-0">
      <time dateTime={created}>{start}</time>
      {end !== start && (
        <>
          {" – "}
          <time dateTime={updated}>{end}</time>
        </>
      )}
    </p>
  );
}

export function ProjectItem({ project, heading: Heading = "h3" }: { project: Project; heading?: "h2" | "h3" }) {
  return (
    <article>
      <div className="flex items-baseline justify-between gap-4">
        <Heading className="font-semibold">
          <a className="link" href={project.href}>
            {project.title}
          </a>
        </Heading>
        {project.stars >= 10 && (
          <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground tabular-nums">
            <Star className="size-3.5" aria-hidden />
            {project.stars}
            <span className="sr-only"> stars on GitHub</span>
          </span>
        )}
      </div>
      <p className="mt-1">
        <LinkedText>{project.description}</LinkedText>
      </p>
      <div className="mt-1 flex flex-wrap justify-between gap-x-6 text-sm text-muted-foreground">
        <p>{project.stack.join(", ")}</p>
        {project.created && project.updated && <Dates created={project.created} updated={project.updated} />}
      </div>
    </article>
  );
}
