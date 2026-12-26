import type { Project } from "@/lib/constants";
import QuarterCarDiagram from "./quarter-car-diagram";

export default function ProjectDetail({ p }: { p: Project }) {
  return (
    <article className="grid gap-x-8 gap-y-12 md:grid-cols-12">
      <div className="md:col-span-6">
        <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border border-rule bg-frost">
          {p.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image} alt={p.imageAlt} className="h-full w-full object-contain" />
          ) : (
            <div className="h-full w-full p-6"><QuarterCarDiagram /></div>
          )}
        </div>
      </div>
      <div className="md:col-span-6">
        <p className="text-sm text-accent">{p.subtitle}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h1>
        <p className="mt-4 max-w-prose">{p.summary}</p>

        <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="font-semibold">My part</dt>
          <dd>{p.role.join(" · ")}</dd>
          <dt className="font-semibold">Tools</dt>
          <dd>{p.tools.join(", ")}</dd>
        </dl>

        <ul className="mt-5 max-w-prose list-disc space-y-2 pl-5 text-sm marker:text-accent">
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>

        {p.repo && (
          <a href={p.repo} className="mt-6 inline-block border-b-2 border-accent pb-0.5 font-semibold hover:text-accent">
            {p.repoLabel ?? "View on GitHub"}
          </a>
        )}
      </div>
      {p.gallery && (
        <div className="md:col-span-12">
          <h2 className="text-lg font-semibold">Onshape CAD</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {p.gallery.map((g) => (
              <li key={g.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} loading="lazy" className="aspect-[4/3] w-full border border-rule bg-white object-contain" />
                <p className="mt-2 text-sm">{g.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {p.results && (
        <div className="md:col-span-12">
          <h2 className="text-lg font-semibold">{p.results.caption}</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            {p.results.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.results.image} alt={p.results.imageAlt ?? ""} className="w-full border border-rule" />
            )}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[30rem] border border-rule text-sm">
                <thead>
                  <tr className="border-b border-rule bg-frost text-left text-accent">
                    {p.results.columns.map((h) => <th key={h} scope="col" className="px-3 py-2 font-medium">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {p.results.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-rule last:border-0">
                      {r.map((cell, i) => (
                        i === 0
                          ? <th key={i} scope="row" className="px-3 py-2 text-left font-medium">{cell}</th>
                          : <td key={i} className={`whitespace-nowrap px-3 py-2 font-mono ${cell === "No" ? "font-semibold" : ""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {p.results.note && <p className="mt-3 text-sm">{p.results.note}</p>}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
