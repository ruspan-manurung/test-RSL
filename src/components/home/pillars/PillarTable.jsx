const getPercent = (curr, target) => {
  if (!target) return 0;
  return Math.min(100, Math.round((curr / target) * 100));
};

export default function PillarTable({ pillar, onBack }) {
  // Safe guard for empty data
  const needs = pillar.needs || [];

  return (
    <div className="h-full flex flex-col">
      {/* Table Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-border-soft bg-surface-soft/30">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white rounded-full transition-colors text-text-muted hover:text-brand-primary"
          >
            ←
          </button>
          <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">
            Detailed Metrics:{" "}
            <span className="text-brand-primary">{pillar.title}</span>
          </h3>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid md:grid-cols-12 gap-6">
          {/* LEFT: Stats Card */}
          <div className="md:col-span-4 bg-gradient-to-br from-brand-primary to-brand-primaryHover rounded-xl p-6 text-white flex flex-col justify-between shadow-lg">
            <div>
              <h4 className="text-white/60 text-xs font-bold uppercase tracking-widest mb-6">
                Total Progress
              </h4>
              <div className="text-5xl font-black tracking-tighter mb-2">
                {pillar.stats?.value || "0%"}
              </div>
              <p className="text-brand-accent text-sm font-medium">
                {pillar.stats?.label || "Status"}
              </p>
            </div>

            {/* Mini visualizer */}
            <div className="flex items-end justify-center gap-2 h-24 mb-4">
              {pillar.needs.slice(0, 10).map((n, i) => {
                const percent = getPercent(n.fulfilled, n.target);

                return (
                  <div key={i} className="w-6 h-full flex items-end">
                    <div
                      style={{ height: `${percent}%` }}
                      className={`w-full rounded-t ${
                        percent >= 100
                          ? "bg-green-500"
                          : percent >= 50
                            ? "bg-brand-accent"
                            : "bg-red-400"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Data Table */}
          <div className="md:col-span-8 bg-white rounded-xl border border-border-soft overflow-hidden shadow-sm">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-xs text-text-muted uppercase font-bold border-b border-border-soft">
                <tr>
                  <th className="px-6 py-3">Item</th>
                  <th className="px-6 py-3 text-center">Goal</th>
                  <th className="px-6 py-3 text-center">Actual</th>
                  <th className="px-6 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-soft">
                {needs.length > 0 ? (
                  needs.map((n, i) => {
                    const percent = getPercent(n.fulfilled, n.target);
                    const isComplete = n.fulfilled >= n.target;

                    return (
                      <tr
                        key={i}
                        className="hover:bg-surface-soft/50 transition-colors"
                      >
                        <td className="px-6 py-4 font-medium text-text-primary">
                          {n.item}
                        </td>
                        <td className="px-6 py-4 text-center text-text-secondary">
                          {n.target}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`px-2 py-1 rounded text-xs font-bold ${isComplete ? "bg-green-100 text-green-700" : "bg-blue-50 text-brand-primary"}`}
                          >
                            {n.fulfilled}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="w-24 ml-auto h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              style={{ width: `${percent}%` }}
                              className={`h-full rounded-full ${isComplete ? "bg-green-500" : "bg-brand-accent"}`}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-8 text-center text-text-muted italic"
                    >
                      No detailed needs data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
