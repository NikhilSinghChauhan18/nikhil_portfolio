"use client";

const skillGroups = [
  { name: "Languages", items: ["Java", "JavaScript", "HTML5", "CSS3"] },
  { name: "Frameworks", items: ["React", "Next.js", "Spring Boot"] },
  { name: "Tools", items: ["Git", "GitHub", "Firebase", "VS Code"] },
  { name: "Concepts", items: ["DSA", "AI/ML", "Agile Development"] }
];

export default function Skills() {
  return (
    <section className="py-24 px-6 lg:px-24">

      <h2 className="text-3xl font-bold mb-16 text-center">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-12">

        {skillGroups.map((group, i) => (
          <div key={i}>

            <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-6 font-bold">
              {group.name}
            </h3>

            <ul className="space-y-3">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="text-lg font-medium hover:text-indigo-400 transition-colors"
                >
                  {skill}
                </li>
              ))}
            </ul>

          </div>
        ))}

      </div>

    </section>
  );
}