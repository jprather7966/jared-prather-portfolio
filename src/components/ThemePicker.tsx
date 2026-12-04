"use client";

import { CheckIcon, ColorWheelIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import type { CSSProperties } from "react";
import { useAccent } from "./AccentProvider";
import { Button } from "./ui/Button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { accents, flavors, toFlavor } from "@/lib/theme";
import { cn } from "@/lib/utils";

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

export default function ThemePicker() {
  const { resolvedTheme, setTheme } = useTheme();
  const { accent, setAccent } = useAccent();
  const currentFlavor = toFlavor(resolvedTheme);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="icon" variant="ghost" aria-label="Theme settings">
          <ColorWheelIcon className="text-primary" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 space-y-4">
        <section className="space-y-2">
          <h2 className="text-sm font-medium">Flavor</h2>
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
                      ? "bg-background text-foreground shadow-sm ring-1 ring-inset ring-primary/70"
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
          <h2 className="text-sm font-medium">
            Accent{" "}
            <span className="font-normal text-primary">
              {capitalize(accent)}
            </span>
          </h2>
          <div className="grid grid-cols-7 gap-2">
            {accents.map((name) => {
              const selected = accent === name;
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
                    "flex aspect-square w-full items-center justify-center rounded-md shadow-sm ring-offset-2 ring-offset-popover transition-transform focus-visible:outline-none focus-visible:ring-2",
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
      </PopoverContent>
    </Popover>
  );
}
