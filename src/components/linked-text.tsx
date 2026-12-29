import { technologies } from "@/lib/technologies";

const names = Object.keys(technologies).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const pattern = new RegExp(`(${names.join("|")})`);

/** Plain text with a link on the first mention of each known technology. */
export function LinkedText({ children }: { children: string }) {
  const seen = new Set<string>();
  return children.split(pattern).map((part, index) => {
    const href = technologies[part];
    if (!href || seen.has(part)) return part;
    seen.add(part);
    return (
      <a key={index} className="link" href={href}>
        {part}
      </a>
    );
  });
}
