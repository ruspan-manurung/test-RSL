function FeatureCard() {
  return (
    <div className="bg-gray-100 rounded-lg p-6">
      <div className="h-40 bg-gray-300 rounded mb-4" />
      <h3 className="text-lg font-semibold mb-2">Best burger in town</h3>
      <p className="text-sm text-gray-600">100% beef and freshly baked buns.</p>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-2 gap-8 px-10">
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
      </div>
    </section>
  );
}
