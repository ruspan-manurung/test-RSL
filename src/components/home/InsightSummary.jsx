import { INSIGHTS_DATA } from "../../data/inventory";

export default function InsightSummary() {
  return (
    <div className="w-full bg-white border border-gray-200 shadow-lg rounded-sm overflow-hidden flex flex-col h-full">
      <div className="p-4 bg-gray-50 border-b border-gray-100">
        <h3 className="text-center font-bold text-gray-700 text-lg">
          Insights Summary
        </h3>
      </div>

      <div className="flex-1 flex flex-col">
        {INSIGHTS_DATA.map((item, index) => (
          <div
            key={index}
            className={`${item.color} flex-1 flex justify-between items-center px-4 py-3 text-white min-h-[70px] border-b border-white/10 last:border-0 hover:brightness-110 transition-all cursor-pointer`}
          >
            <div>
              <div className="text-2xl font-black leading-none mb-1">
                {item.value}
              </div>
              <div className="text-[10px] uppercase font-bold tracking-wide opacity-90">
                {item.label}
              </div>
            </div>
            <div className="text-3xl opacity-30 drop-shadow-sm">
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="p-2 bg-white text-center border-t">
        <p className="text-[10px] text-gray-400 font-mono">
          Data as of: {new Date().toLocaleString()}
        </p>
      </div>
    </div>
  );
}
