import { cn } from "@/lib/utils";

/**
 * Renders text with `**marked**` parts in the visitor's accent color, so
 * content in src/data can highlight words: "Hey! I'm **Jared Prather**".
 */
export default function AccentText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  // split() with a capture group puts the marked parts at odd indices.
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className={cn("text-primary transition-colors", className)}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
