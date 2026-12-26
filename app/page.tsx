import Navbar from "@/components/navbar";
import Link from "next/link";
import QuarterCarDiagram from "@/components/quarter-car-diagram";
import { profile, education, certificates, experience, projects, skills, involvement } from "@/lib/constants";

function Section({ id, title, snow, children }: { id: string; title: string; snow?: boolean; children: React.ReactNode }) {
  return (
    <section className={`px-5 py-16 ${snow ? "snow" : "border-b border-rule"}`} aria-labelledby={id}>
      <div className="mx-auto max-w-5xl">
        <h2 id={id} className="text-3xl font-semibold tracking-tight">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar name={profile.shortName} />
      <main id="top">
        <section className="snow px-5 py-16 sm:py-24">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-sm text-accent">{profile.title}</p>
              <h1 className="mt-3 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{profile.name}</h1>
              <p className="mt-6 max-w-xl text-lg">{profile.summary}</p>
              <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
                <a href="#projects" className="bg-ink px-5 py-3 text-paper hover:bg-accent">See my projects</a>
                <a href={`mailto:${profile.email}`} className="border border-ink bg-paper px-5 py-3 hover:border-accent hover:text-accent">Email me</a>
              </div>
            </div>
            <table className="w-full border border-rule bg-paper text-sm md:col-span-5">
              <tbody>
                {[
                  ["Drawn by", profile.name],
                  ["Program", "B.S. Mechanical Engineering, UCLA"],
                  ["Grad date", "June 2028"],
                  ["Looking for", "Summer 2027 internship"],
                  ["Based in", profile.location],
                  ["Tools", "SolidWorks, Onshape, MATLAB"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-rule last:border-0">
                    <th scope="row" className="w-28 border-r border-rule px-3 py-2 text-left font-medium text-accent">{k}</th>
                    <td className="px-3 py-2">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Section id="projects" title="Projects">
          <ul className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden border border-rule bg-frost group-hover:border-accent">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt={p.imageAlt} className="h-full w-full object-contain" />
                    ) : (
                      <div className="h-full w-full p-4"><QuarterCarDiagram /></div>
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm">{p.short}</p>
                  <span className="mt-3 inline-block border-b-2 border-accent text-sm font-semibold group-hover:text-accent">Read more</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <div className="mt-8 space-y-10">
            {experience.map((e) => (
              <article key={e.role} className="grid gap-4 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3 className="text-xl font-semibold">{e.role}</h3>
                  <p className="text-sm">{e.org}</p>
                  <p className="mt-1 text-sm text-accent">{e.date}</p>
                </div>
                <div className="md:col-span-8">
                  <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <p className="mt-3 text-sm"><span className="font-semibold">Tools:</span> {e.tools.join(", ")}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group} className="border-l-2 border-accent pl-4">
                <dt className="font-semibold">{s.group}</dt>
                <dd className="text-sm">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {education.map((e) => (
              <article key={e.school}>
                <h3 className="text-lg font-semibold">{e.school}</h3>
                <p>{e.degree}</p>
                <p className="mt-1 text-sm text-accent">{e.date}</p>
                <p className="text-sm">{e.detail}</p>
              </article>
            ))}
          </div>
          <h3 className="mt-14 text-xl font-semibold">Work and community</h3>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {involvement.map((i) => (
              <article key={i.role} className="text-sm">
                <h4 className="font-semibold">{i.role}</h4>
                <p>{i.org}</p>
                <p className="text-accent">{i.date}</p>
                <p className="mt-2">{i.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certificates" title="Certificates">
          <p className="mt-2 max-w-prose">Select one to view it full size.</p>
          <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
            {certificates.map((c) => (
              <article key={c.group} className="border-t-4 border-sky bg-frost p-5">
                <h3 className="text-lg font-semibold leading-snug">{c.group}</h3>
                <p className="text-sm">{c.issuer}</p>
                <ul className="mt-5 space-y-5">
                  {c.items.map((it) => (
                    <li key={it.image}>
                      <a href={it.image} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={it.image} alt={it.imageAlt} loading="lazy" className="aspect-[4/3] w-28 shrink-0 border border-rule bg-white object-contain group-hover:border-accent" />
                        <span className="text-sm leading-snug">
                          <span className="block font-semibold group-hover:text-accent">{it.title}</span>
                          <span className="mt-1 block text-accent">{it.date}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact" snow>
          <p className="mt-2 max-w-prose">I am looking for a Summer 2027 mechanical engineering internship. Email is the fastest way to reach me.</p>
          <ul className="mt-6 space-y-2">
            <li><a className="border-b-2 border-accent hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="border-b-2 border-accent hover:text-accent" href={profile.linkedin}>LinkedIn</a></li>
            <li><a className="border-b-2 border-accent hover:text-accent" href={profile.github}>GitHub</a></li>
            <li className="text-sm">{profile.phone} · {profile.location} · {profile.status}</li>
          </ul>
        </Section>
      </main>
      <footer className="py-6 text-center text-sm">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
