import MetricCard from "./MetricCard";

export default function MetricList({ items }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <MetricCard
          key={item.id}
          label={item.label}
          value={item.value}
          suffix={item.suffix}
        />
      ))}
    </div>
  );
}
