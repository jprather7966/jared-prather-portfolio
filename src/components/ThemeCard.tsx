"use client";

import { BlendingModeIcon, CheckIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { useEffect, useState, type CSSProperties } from "react";
import { useAccent } from "./AccentProvider";
import { Card } from "./ui/Card";
import { accents, flavors, toFlavor } from "@/lib/theme";
import { cn } from "@/lib/utils";

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

export default function ThemeCard() {
  const { resolvedTheme, setTheme } = useTheme();
  const { accent, setAccent } = useAccent();

  // The saved flavor/accent are only known in the browser. Show no selection
  // until mounted so the server HTML and first client render match.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const currentFlavor = mounted ? toFlavor(resolvedTheme) : null;
  const currentAccent = mounted ? accent : null;

  return (
    <Card className="flex flex-col gap-4 p-4">
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        <BlendingModeIcon className="size-4 text-primary" />
        Theme
      </h2>

      <section className="space-y-2">
        <h3 className="text-xs font-medium text-muted-foreground">Flavor</h3>
        <div className="flex gap-1 rounded-md p-1 ring-1 ring-border">
          {flavors.map((flavor) => {
            const selected = currentFlavor === flavor.id;
            return (
              <button
                key={flavor.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setTheme(flavor.id)}
                className={cn(
                  "flex-auto whitespace-nowrap rounded px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  selected
                    ? "bg-secondary text-foreground shadow-sm ring-1 ring-inset ring-primary/70"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {flavor.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-xs font-medium text-muted-foreground">
          Accent{" "}
          {currentAccent && (
            <span className="font-normal text-primary">
              {capitalize(currentAccent)}
            </span>
          )}
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {accents.map((name) => {
            const selected = currentAccent === name;
            const color = `hsl(var(--ctp-${name}))`;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={selected}
                aria-label={`${capitalize(name)} accent`}
                title={capitalize(name)}
                onClick={() => setAccent(name)}
                style={
                  {
                    backgroundColor: color,
                    "--tw-ring-color": color,
                  } as CSSProperties
                }
                className={cn(
                  "flex aspect-square w-full items-center justify-center rounded-md shadow-sm ring-offset-2 ring-offset-card transition-transform focus-visible:outline-none focus-visible:ring-2",
                  selected ? "ring-2" : "hover:scale-110",
                )}
              >
                {selected && (
                  <CheckIcon className="size-4 text-[hsl(var(--ctp-base))]" />
                )}
              </button>
            );
          })}
        </div>
      </section>
    </Card>
  );
}
