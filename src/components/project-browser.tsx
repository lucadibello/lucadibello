import { useState } from "react";
import { ProjectItem } from "@/components/project-item";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { areas } from "@/lib/areas";
import type { Project } from "@/lib/projects";

const ALL = "All";

const sorts = {
  Newest: (a: Project, b: Project) => (b.created ?? "").localeCompare(a.created ?? ""),
  "Most starred": (a: Project, b: Project) => b.stars - a.stars,
};
type Sort = keyof typeof sorts;

function Choice<T extends string>(props: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <ToggleGroup
      aria-label={props.label}
      variant="outline"
      size="sm"
      className="flex-wrap"
      value={[props.value]}
      // Clicking the active option would clear the group: keep it selected instead.
      onValueChange={([next]) => next && props.onChange(next as T)}
    >
      {props.options.map((option) => (
        <ToggleGroupItem
          key={option}
          value={option}
          className="aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {option}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [area, setArea] = useState<(typeof areas)[number] | typeof ALL>(ALL);
  const [sort, setSort] = useState<Sort>("Newest");
  const visible = projects.filter((p) => area === ALL || p.area === area).sort(sorts[sort]);

  return (
    <>
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-3">
        <Choice label="Filter by area" options={[ALL, ...areas]} value={area} onChange={setArea} />
        <Choice label="Sort by" options={Object.keys(sorts) as Sort[]} value={sort} onChange={setSort} />
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} projects shown
      </p>
      <ul className="mt-8 divide-y border-t">
        {visible.map((project) => (
          <li key={project.id} className="py-6">
            <ProjectItem project={project} heading="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}
