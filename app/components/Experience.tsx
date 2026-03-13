
"use client";

export default function Experience() {
  return (
    <section className="py-24 px-6 lg:px-24">
      <h2 className="text-3xl font-bold mb-12 text-white/40">
        Work Experience
      </h2>

      <div className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/10 relative overflow-hidden group">

        <div className="absolute top-0 right-0 p-10 text-white/5 font-bold text-6xl group-hover:text-indigo-500/10 transition-colors">
          01
        </div>

        <div className="flex flex-col md:flex-row justify-between mb-8">
          <div>
            <h3 className="text-3xl font-bold">
              Program Intern
            </h3>

            <p className="text-indigo-400 text-xl">
              Estrel AI (WiiZ)
            </p>
          </div>

          <p className="text-white/40 font-mono">
            Dec 2025 — Jan 2026
          </p>
        </div>

        <ul className="space-y-4 text-white/70 text-lg max-w-3xl">
          <li className="flex gap-3">
            <span className="text-indigo-500">•</span>
            Worked on the design and execution of Agentic AI use cases.
          </li>

          <li className="flex gap-3">
            <span className="text-indigo-500">•</span>
            Gained exposure to building AI-driven workflows in the WiiZ ecosystem.
          </li>

          <li className="flex gap-3">
            <span className="text-indigo-500">•</span>
            Completed a 15-day hands-on intensive AI program.
          </li>
        </ul>

      </div>
    </section>
  );
}

