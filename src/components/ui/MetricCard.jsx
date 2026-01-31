export default function MetricCard({ label, value, suffix }) {
  return (
    <div className="rounded-lg border p-4 bg-white">
      <div className="text-2xl font-semibold">
        {value}
        {suffix && <span className="text-base ml-1">{suffix}</span>}
      </div>
      <div className="text-sm opacity-60 mt-1">{label}</div>
    </div>
  );
}
