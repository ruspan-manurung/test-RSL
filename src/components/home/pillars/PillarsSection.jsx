import { useEffect, useState } from "react";
import PillarSummary from "./PillarSummary";
import PillarTable from "./PillarTable";

export default function PillarsSection() {
  const [pillars, setPillars] = useState([]); // In real app, put dummy data here if fetch fails for demo
  const [active, setActive] = useState(0);
  const [showDetail, setShowDetail] = useState(false);
  const [loading, setLoading] = useState(true);

  // MOCK DATA for display purposes if fetch fails
  const MOCK_DATA = [
    {
      id: 1,
      title: "Vision",
      heading: "Sharing the Vision",
      description: "Empowering communities to prevent blindness.",
      stats: { value: "85%", label: "Coverage" },
      needs: [],
    },
    {
      id: 2,
      title: "Hunger",
      heading: "Relieving Hunger",
      description: "Serving meals to those in need.",
      stats: { value: "120%", label: "Goal Met" },
      needs: [],
    },
    {
      id: 3,
      title: "Environment",
      heading: "Protecting Earth",
      description: "Planting trees for a greener future.",
      stats: { value: "45%", label: "In Progress" },
      needs: [],
    },
  ];

  useEffect(() => {
    fetch("http://localhost:3000/pillars")
      .then((res) => res.json())
      .then((data) => {
        setPillars(data.length ? data : MOCK_DATA);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch pillars:", err);
        setPillars(MOCK_DATA); // Fallback
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="py-20 text-center text-text-secondary">
        Loading Metrics...
      </div>
    );

  const current = pillars[active] || pillars[0];

  return (
    <section className="py-12 bg-surface-soft">
      <div className="max-w-6xl mx-auto px-4">

        {/* MAIN CARD WIDGET */}
        <div className="bg-surface-base rounded-2xl border border-border-soft shadow-xl shadow-brand-primary/5 min-h-[500px] flex flex-col overflow-hidden">
          {/* TABS HEADER */}
          <div className="flex flex-wrap gap-1 px-2 py-2 border-b border-border-soft bg-surface-soft/50 backdrop-blur-sm">
            {pillars.map((p, i) => {
              const isActive = i === active;
              return (
                <button
                  key={p.id || i}
                  onClick={() => {
                    setShowDetail(false);
                    setActive(i);
                  }}
                  className={`
                    px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all duration-200
                    ${
                      isActive
                        ? "bg-white text-brand-primary shadow-sm ring-1 ring-border-soft translate-y-0"
                        : "text-text-muted hover:text-brand-primary hover:bg-white/50"
                    }
                  `}
                >
                  {p.title}
                </button>
              );
            })}
          </div>

          {/* CONTENT AREA */}
          <div className="relative flex-1 bg-surface-base">
            {/* SUMMARY VIEW */}
            <div
              className={`absolute inset-0 transition-all duration-500 ease-out p-8 flex items-center justify-center
                ${showDetail ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"}`}
            >
              <PillarSummary
                pillar={current}
                onOpen={() => setShowDetail(true)}
              />
            </div>

            {/* DETAIL TABLE VIEW */}
            <div
              className={`absolute inset-0 transition-all duration-500 ease-out bg-surface-base
                ${showDetail ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"}`}
            >
              <PillarTable
                pillar={current}
                onBack={() => setShowDetail(false)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
