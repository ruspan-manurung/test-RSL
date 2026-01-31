import HeroLeft from "./HeroLeft";
import HeroCenter from "./HeroCenter";
import HeroRight from "./HeroRight";

export default function HeroSection() {
  return (
    <section className="mt-10 py-12 bg-surface-soft border-b border-border-soft">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* User Profile / Left Nav (Placeholder) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <HeroLeft />
          </aside>

          {/* Main Feed / Actions */}
          <main className="lg:col-span-6">
            <HeroCenter />
          </main>

          {/* Quick Links / Sidebar */}
          <aside className="lg:col-span-3">
            <HeroRight />
          </aside>
        </div>
      </div>
    </section>
  );
}
