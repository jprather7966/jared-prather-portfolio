import AccentText from "@/components/AccentText";
import Experience from "@/components/Experience";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
import LinkWithIcon from "@/components/LinkWithIcon";
import LocationCard from "@/components/LocationCard";
import ThemeCard from "@/components/ThemeCard";
import Projects from "@/components/Projects";
import Socials from "@/components/Socials";
import { Button } from "@/components/ui/Button";
import projectsData from "@/data/projects.json";
import { locationSchema } from "@/lib/schemas";
import { ArrowRightIcon, FileDown } from "lucide-react";
import Link from "next/link";

import homeContent from "@/data/home.json";

const PROJECT_LIMIT = 2;

export default function Home() {
  const { introduction, photo, resume } = homeContent as {
    introduction: typeof homeContent.introduction;
    photo: string | null;
    resume: string | null;
  };
  const hasProjects = projectsData.projects.length > 0;
  const location = locationSchema.parse(homeContent.location);

  return (
    <article className="mt-8 flex flex-col gap-16 pb-16">
      <section className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        {photo && (
          <ImageWithSkeleton
            src={photo}
            alt="Photo of Jared Prather"
            width={175}
            height={233}
            sizes="175px"
            quality={85}
            priority
            containerClassName="h-[233px] w-[175px] shrink-0 rounded-lg shadow-lg md:ml-8"
            className="h-full w-full object-cover"
          />
        )}

        <div className="flex max-w-[320px] flex-col sm:max-w-full">
          <h1 className="title text-balance text-4xl sm:text-5xl">
            <AccentText text={introduction.greeting} />
          </h1>

          <p className="mt-2 text-sm font-medium sm:text-base">
            {introduction.tagline}
          </p>

          <p className="mt-4 max-w-sm text-balance text-sm sm:text-base">
            {introduction.description}
          </p>

          <section className="mt-6 flex flex-wrap items-center gap-4">
            {resume && (
              <Link href={resume} target="_blank">
                <Button variant="outline">
                  <span className="font-semibold">Resume</span>
                  <FileDown className="ml-2 size-5" />
                </Button>
              </Link>
            )}
            <Socials />
          </section>
        </div>
      </section>

      <Experience />

      <section className="grid gap-4 md:grid-cols-2">
        <LocationCard location={location} />
        <ThemeCard />
      </section>

      {hasProjects && (
        <section className="flex flex-col gap-8">
          <div className="flex justify-between">
            <h2 className="title text-2xl sm:text-3xl">featured projects</h2>
            <LinkWithIcon
              href="/projects"
              position="right"
              icon={<ArrowRightIcon className="size-5" />}
              text="view more"
            />
          </div>
          <Projects limit={PROJECT_LIMIT} />
        </section>
      )}
    </article>
  );
}
