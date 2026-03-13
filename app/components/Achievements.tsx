
"use client";

import { Trophy, Code, Award } from "lucide-react";

export default function Achievements() {
  const highlights = [
    {
      icon: Trophy,
      title: "SIH 2025 Winner",
      desc: "National Level Winner solving real-world challenges."
    },
    {
      icon: Code,
      title: "200+ LeetCode",
      desc: "Solved questions in Data Structures & Algorithms."
    },
    {
      icon: Award,
      title: "Gen AI Fluency",
      desc: "Certified in Generative AI and AI workflows."
    }
  ];

  return (
    <section className="py-24 px-6 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {highlights.map((item, i) => (
          <div
            key={i}
            className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-indigo-500/30 transition-all"
          >
            <item.icon
              className="text-indigo-500 mb-6"
              size={32}
            />

            <h3 className="text-2xl font-bold mb-2">
              {item.title}
            </h3>

            <p className="text-white/40">
              {item.desc}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}

