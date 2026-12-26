import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import ProjectDetail from "@/components/project-detail";
import { profile, projects } from "@/lib/constants";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? { title: `${p.title} | ${profile.name}`, description: p.short } : {};
}

export default function ProjectPage({ params }: Props) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return (
    <>
      <Navbar name={profile.shortName} />
      <div className="snow h-16" aria-hidden="true" />
      <main id="top" className="px-5 py-10"><div className="mx-auto max-w-5xl">
        <Link href="/#projects" className="mb-8 inline-block border-b-2 border-accent text-sm font-semibold hover:text-accent">Back to all projects</Link>
        <ProjectDetail p={p} />
      </div></main>
    </>
  );
}
